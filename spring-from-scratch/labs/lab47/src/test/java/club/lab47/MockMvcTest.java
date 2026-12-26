package club.lab47;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.handler;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.test.web.servlet.MockMvc;

/** The whole application, with no server. MockMvc hands each request to the DispatcherServlet. */
@SpringBootTest
@AutoConfigureMockMvc
class MockMvcTest {

    @Autowired
    MockMvc mvc;

    @Autowired
    CallLog calls;

    /** Who is waiting while the method of the controller runs, from the test inwards. */
    @Test
    @Order(1)
    void noServer() throws Exception {
        mvc.perform(get("/bookings/1")).andExpect(status().isOk());
        List<String> stack = calls.stack();

        List<String> path = List.of(
                "org.springframework.test.web.servlet.MockMvc",
                "org.springframework.web.filter.CharacterEncodingFilter", // a filter that Boot declares
                "org.springframework.web.servlet.DispatcherServlet",
                "org.springframework.web.servlet.mvc.method.annotation.RequestMappingHandlerAdapter",
                "club.lab47.BookingController");
        path.stream().filter(stack::contains).forEach(name -> System.out.println(name.substring(name.lastIndexOf('.') + 1)));
        boolean tomcat = stack.stream().anyMatch(name -> name.startsWith("org.apache.catalina"));
        System.out.println("Is a class of Tomcat there? " + tomcat);

        // The stack has the last one called first, so each one is nearer its end than the next.
        assertTrue(stack.containsAll(path));
        for (int i = 0; i < path.size() - 1; i++) {
            assertTrue(stack.indexOf(path.get(i)) > stack.indexOf(path.get(i + 1)));
        }
        assertFalse(tomcat);
    }

    /** A request, and what is expected of its response: the status, the type and one piece of the JSON. */
    @Test
    @Order(2)
    void getBooking() throws Exception {
        MockHttpServletResponse response = mvc.perform(get("/bookings/1"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.court").value(2))
                .andReturn().getResponse();

        System.out.println("Status: " + response.getStatus());
        System.out.println("Body: " + response.getContentAsString());

        assertEquals("{\"id\":1,\"memberId\":1,\"court\":2}", response.getContentAsString());
    }

    /** Booking 9 does not exist, so both expectations are false. Only the first one is checked. */
    @Test
    @Order(3)
    void firstFailure() {
        AssertionError failure = assertThrows(AssertionError.class, () ->
                mvc.perform(get("/bookings/9"))
                        .andExpect(status().isOk())
                        .andExpect(jsonPath("$.court").value(2)));

        System.out.println(failure.getMessage());

        assertEquals("Status expected:<200> but was:<404>", failure.getMessage());
    }

    /** A body goes in as text, and its Content-Type says that it is JSON. */
    @Test
    @Order(4)
    void createBooking() throws Exception {
        MockHttpServletResponse response = mvc.perform(post("/bookings")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"memberId\":2,\"court\":3}"))
                .andExpect(status().isCreated())
                .andExpect(header().string("Location", "/bookings/3"))
                .andReturn().getResponse();

        System.out.println("Status: " + response.getStatus());
        System.out.println("Location: " + response.getHeader("Location"));

        mvc.perform(get("/bookings/3")).andExpect(jsonPath("$.court").value(3));
    }

    /** The same body, without saying what it is: nobody converts it, and the controller is not called. */
    @Test
    @Order(4)
    void withoutContentType() throws Exception {
        MockHttpServletResponse response = mvc.perform(post("/bookings")
                        .content("{\"memberId\":2,\"court\":3}"))
                .andExpect(status().isUnsupportedMediaType())
                .andReturn().getResponse();

        System.out.println("Status: " + response.getStatus());
    }

    /** print() writes the request, who served it, and the response. */
    @Test
    @Order(5)
    void printExchange() throws Exception {
        mvc.perform(get("/bookings/1"))
                .andDo(print())
                .andExpect(handler().handlerType(BookingController.class))
                .andExpect(handler().methodName("one"));
    }

    /** Nobody serves /courts. The status is there; the error page, which the server asks for, is not. */
    @Test
    @Order(6)
    void emptyErrorBody() throws Exception {
        MockHttpServletResponse response = mvc.perform(get("/courts"))
                .andExpect(status().isNotFound())
                .andExpect(content().string(""))
                .andReturn().getResponse();

        System.out.println("Status: " + response.getStatus());
        System.out.println("Is the body empty? " + response.getContentAsString().isEmpty());
    }
}

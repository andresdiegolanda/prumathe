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

import java.io.IOException;
import java.net.ServerSocket;
import java.net.Socket;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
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

    /** The port that application.properties asks for. */
    @Value("${server.port}")
    int port;

    /** The application answers, and its port is free: the test itself can take it. */
    @Test
    @Order(1)
    void noServer() throws Exception {
        int status = mvc.perform(get("/bookings/1")).andReturn().getResponse().getStatus();
        boolean listening = isListening(port);
        boolean taken = canTake(port);

        System.out.println("GET /bookings/1: " + status);
        System.out.println("Is anybody listening on port " + port + "? " + listening);
        System.out.println("Can the test take that port? " + taken);

        assertEquals(200, status);
        assertFalse(listening);
        assertTrue(taken);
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

    /** print() writes the request, who handled it, and the response. */
    @Test
    @Order(5)
    void printExchange() throws Exception {
        mvc.perform(get("/bookings/1"))
                .andDo(print())
                .andExpect(handler().handlerType(BookingController.class))
                .andExpect(handler().methodName("one"));
    }

    /** Nobody handles /courts. The status is there; the error page, which the server asks for, is not. */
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

    static boolean isListening(int port) {
        try (Socket connection = new Socket("127.0.0.1", port)) {
            return connection.isConnected();
        } catch (IOException refused) {
            return false;
        }
    }

    static boolean canTake(int port) {
        try (ServerSocket mine = new ServerSocket(port)) {
            return mine.isBound();
        } catch (IOException taken) {
            return false;
        }
    }
}

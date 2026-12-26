package club.lab48;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

import java.util.Optional;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.beans.factory.NoSuchBeanDefinitionException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.ApplicationContext;
import org.springframework.core.NestedExceptionUtils;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.test.web.servlet.MockMvc;

/** Only the web layer, with one controller. The service is a mock. */
@WebMvcTest(BookingController.class)
@ExtendWith(MockitoExtension.class) // creates the field with @Mock
class WebSliceTest {

    @Autowired
    MockMvc mvc;

    @Autowired
    ApplicationContext context;

    @MockBean
    BookingService service;

    @Mock
    BookingService loose;

    /** The test says what the service answers for 7. About 8 it says nothing. */
    @Test
    @Order(2)
    void mockedService() throws Exception {
        when(service.find(7)).thenReturn(Optional.of(new Booking(7L, 2, 3)));

        MockHttpServletResponse seven = mvc.perform(get("/bookings/7")).andReturn().getResponse();
        MockHttpServletResponse eight = mvc.perform(get("/bookings/8")).andReturn().getResponse();

        System.out.println("Booking 7: " + seven.getStatus() + " " + seven.getContentAsString());
        System.out.println("Booking 8: " + eight.getStatus());

        assertEquals(200, seven.getStatus());
        assertEquals("{\"id\":7,\"memberId\":2,\"court\":3}", seven.getContentAsString());
        assertEquals(404, eight.getStatus());
    }

    /** Two mocks of the same class. Which one is in the container? */
    @Test
    @Order(3)
    void whichIsTheBean() {
        BookingService bean = context.getBean(BookingService.class);

        System.out.println("Is the bean the mock of @MockBean? " + (bean == service));
        System.out.println("Is the bean the mock of @Mock? " + (bean == loose));

        assertSame(service, bean);
        assertNotSame(loose, bean);
    }

    /** The same slice with @Mock alone: nobody gives a service to the controller. */
    @Test
    @Order(3)
    void onlyMock() {
        IllegalStateException failure = assertThrows(IllegalStateException.class,
                () -> ContextsTest.contextOf(OnlyMock.class));
        Throwable cause = NestedExceptionUtils.getMostSpecificCause(failure);

        System.out.println("Cause: " + cause.getClass().getSimpleName());

        assertEquals(NoSuchBeanDefinitionException.class, cause.getClass());
        assertEquals(BookingService.class, ((NoSuchBeanDefinitionException) cause).getBeanType());
    }

    @WebMvcTest(BookingController.class)
    @ExtendWith(MockitoExtension.class)
    static class OnlyMock {

        @Mock
        BookingService service;
    }
}

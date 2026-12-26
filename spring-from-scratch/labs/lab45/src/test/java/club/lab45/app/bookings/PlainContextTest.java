package club.lab45.app.bookings;

import static org.junit.jupiter.api.Assertions.assertEquals;

import club.lab45.app.ClubApplication;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

/** The same main class, asked for with the annotation of Spring and not with the one of Boot. */
@SpringJUnitConfig(ClubApplication.class)
class PlainContextTest {

    @Autowired
    private BookingService service;

    /** The beans are there, but nobody read application.properties. */
    @Test
    @Order(3)
    void withoutBootTest() {
        System.out.println(service.report());
        System.out.println(service.json(1));

        assertEquals("(no name), bookings: 2", service.report());
        assertEquals("{\"id\":1,\"memberId\":1,\"court\":2}", service.json(1));
    }
}

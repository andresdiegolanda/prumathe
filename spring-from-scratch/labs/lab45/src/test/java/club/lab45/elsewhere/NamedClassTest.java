package club.lab45.elsewhere;

import static org.junit.jupiter.api.Assertions.assertEquals;

import club.lab45.app.ClubApplication;
import club.lab45.app.bookings.BookingService;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

/** In the same package as MovedBookings, but it says which class it wants: nobody has to look for it. */
@SpringBootTest(classes = ClubApplication.class)
class NamedClassTest {

    @Autowired
    private BookingService service;

    /** The application is found again, from a package that is not under it. */
    @Test
    @Order(4)
    void namedClass() {
        System.out.println(service.report());

        assertEquals("Club Norte, bookings: 2", service.report());
    }
}

package club.lab45.elsewhere;

import static org.junit.jupiter.api.Assertions.assertEquals;

import club.lab45.app.bookings.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

/**
 * A test like the one of the application, in a package that is not under it. It fails on purpose, so only
 * SearchTest starts it: that is why its name does not end in Test, and its annotation has the full name.
 */
@SpringBootTest
class MovedBookings {

    @Autowired
    private BookingService service;

    @org.junit.jupiter.api.Test
    void report() {
        assertEquals("Club Norte, bookings: 2", service.report());
    }
}

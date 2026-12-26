package club.lab48;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/** The layer in the middle, with Mockito and without Spring. */
@ExtendWith(MockitoExtension.class)
class ServiceAloneTest {

    @Mock
    BookingRepository bookings;

    /** The test creates the service with new, and gives it the mock by hand. */
    @Test
    @Order(4)
    void withoutSpring() {
        BookingService service = new BookingService(bookings);
        when(bookings.findByCourt(3)).thenReturn(List.of(new Booking(2, 3)));

        boolean three = service.isFree(3);
        boolean four = service.isFree(4);

        System.out.println("Is court 3 free? " + three);
        System.out.println("Is court 4 free? " + four);

        assertFalse(three);
        assertTrue(four);
    }
}

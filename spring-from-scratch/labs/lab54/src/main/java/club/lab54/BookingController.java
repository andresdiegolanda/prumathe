package club.lab54;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** An address of the club, to compare it with the ones of Actuator. */
@RestController
public class BookingController {

    @GetMapping("/bookings")
    public List<Booking> all() {
        return List.of(new Booking(1, 1, 2), new Booking(2, 3, 1));
    }
}

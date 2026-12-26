package club.lab41;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** Answers the addresses that start with /bookings. */
@RestController
@RequestMapping("/bookings")
public class BookingController {

    private final List<Booking> bookings = List.of(new Booking(1, 1, 2), new Booking(2, 3, 1));

    /** GET /bookings: all of them. */
    @GetMapping
    public List<Booking> all() {
        return bookings;
    }

    /** GET /bookings/search?court=2: the court comes in the query, and it is required. */
    @GetMapping("/search")
    public List<Booking> ofCourt(@RequestParam int court) {
        return bookings.stream().filter(booking -> booking.court() == court).toList();
    }
}

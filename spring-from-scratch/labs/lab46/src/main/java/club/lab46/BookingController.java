package club.lab46;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

/** Answers the bookings of the club, kept in memory. */
@RestController
public class BookingController {

    private final Map<Integer, Booking> bookings = Map.of(
            1, new Booking(1, 1, 2),
            2, new Booking(2, 3, 1));

    @GetMapping("/bookings")
    public List<Booking> all() {
        return List.of(bookings.get(1), bookings.get(2));
    }

    /** 200 with the booking, or 404 if there is none with that number. */
    @GetMapping("/bookings/{id}")
    public ResponseEntity<Booking> one(@PathVariable int id) {
        return ResponseEntity.of(Optional.ofNullable(bookings.get(id)));
    }
}

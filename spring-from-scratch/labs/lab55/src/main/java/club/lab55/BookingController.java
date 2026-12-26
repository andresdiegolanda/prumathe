package club.lab55;

import java.net.URI;
import java.util.Collection;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/** The bookings over HTTP. It knows nothing about metrics. */
@RestController
public class BookingController {

    private final BookingService service;

    public BookingController(BookingService service) {
        this.service = service;
    }

    @GetMapping("/bookings")
    public Collection<Booking> all() {
        return service.all();
    }

    @PostMapping("/bookings")
    public ResponseEntity<Booking> book(@RequestBody Booking asked) {
        Booking booking = service.book(asked.memberId(), asked.court());
        return ResponseEntity.created(URI.create("/bookings/" + booking.id())).body(booking);
    }

    @DeleteMapping("/bookings/{id}")
    public ResponseEntity<Void> cancel(@PathVariable int id) {
        return service.cancel(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}

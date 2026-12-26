package club.lab43.server;

import club.lab43.Booking;
import java.net.URI;
import java.util.Collection;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentSkipListMap;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/** The bookings of the club, in memory. Each verb answers with its status. */
@RestController
public class BookingController {

    private final Map<Integer, Booking> bookings = new ConcurrentSkipListMap<>();
    private final AtomicInteger lastId = new AtomicInteger(2);

    public BookingController() {
        bookings.put(1, new Booking(1, 1, 2)); // Ana, court 2
        bookings.put(2, new Booking(2, 3, 1)); // Carla, court 1
    }

    @GetMapping("/bookings")
    public Collection<Booking> all() {
        return bookings.values();
    }

    @GetMapping("/bookings/{id}")
    public ResponseEntity<Booking> one(@PathVariable int id) {
        return ResponseEntity.of(Optional.ofNullable(bookings.get(id))); // 200, or 404
    }

    @PostMapping("/bookings")
    public ResponseEntity<Void> create(@RequestBody Booking booking) {
        int id = lastId.incrementAndGet(); // the server chooses the id, whatever the client sent
        bookings.put(id, new Booking(id, booking.memberId(), booking.court()));
        return ResponseEntity.created(URI.create("/bookings/" + id)).build(); // 201, with Location
    }

    @PutMapping("/bookings/{id}")
    public ResponseEntity<Void> change(@PathVariable int id, @RequestBody Booking booking) {
        if (!bookings.containsKey(id)) {
            return ResponseEntity.notFound().build();
        }
        bookings.put(id, new Booking(id, booking.memberId(), booking.court()));
        return ResponseEntity.noContent().build(); // 204
    }

    @DeleteMapping("/bookings/{id}")
    public ResponseEntity<Void> delete(@PathVariable int id) {
        return bookings.remove(id) == null ? ResponseEntity.notFound().build() : ResponseEntity.noContent().build();
    }

    /** An address that always fails, to see from the client an error that is the server's fault. */
    @GetMapping("/report")
    public ResponseEntity<Void> report() {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build(); // 500
    }
}

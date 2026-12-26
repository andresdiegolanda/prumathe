package club.lab51;

import java.net.URI;
import java.util.Collection;
import java.util.Map;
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
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/** The bookings of the courts, kept in memory. Nothing here says who may change them. */
@RestController
public class BookingController {

    private final Map<Integer, Booking> bookings = new ConcurrentSkipListMap<>(
            Map.of(1, new Booking(1, 1, 2), 2, new Booking(2, 3, 1)));
    private final AtomicInteger lastId = new AtomicInteger(2);

    @GetMapping("/bookings")
    public Collection<Booking> all() {
        return bookings.values();
    }

    @GetMapping("/bookings/{id}")
    public Booking one(@PathVariable int id) {
        return existing(id);
    }

    @PostMapping("/bookings")
    public ResponseEntity<Booking> create(@RequestBody Booking asked) {
        Booking booking = new Booking(lastId.incrementAndGet(), asked.memberId(), asked.court());
        bookings.put(booking.id(), booking);
        return ResponseEntity.created(URI.create("/bookings/" + booking.id())).body(booking);
    }

    @PutMapping("/bookings/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void change(@PathVariable int id, @RequestBody Booking asked) {
        existing(id);
        bookings.put(id, new Booking(id, asked.memberId(), asked.court()));
    }

    @DeleteMapping("/bookings/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable int id) {
        existing(id);
        bookings.remove(id);
    }

    private Booking existing(int id) {
        Booking booking = bookings.get(id);
        if (booking == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        return booking;
    }
}

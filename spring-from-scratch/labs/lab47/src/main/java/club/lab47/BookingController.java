package club.lab47;

import java.net.URI;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** The bookings of the club, over HTTP. Nothing here knows whether a server or a test is calling. */
@RestController
@RequestMapping("/bookings")
public class BookingController {

    private final BookingRepository bookings;
    private final CallLog calls;

    public BookingController(BookingRepository bookings, CallLog calls) {
        this.bookings = bookings;
        this.calls = calls;
    }

    @GetMapping
    public List<Booking> all() {
        return bookings.findAll();
    }

    /** 200 with the booking, or 404 if it is not there. */
    @GetMapping("/{id}")
    public ResponseEntity<Booking> one(@PathVariable int id) {
        calls.record();
        return ResponseEntity.of(bookings.findById(id));
    }

    /** 201, and the header Location says where the new booking is. */
    @PostMapping
    public ResponseEntity<Void> create(@RequestBody Booking booking) {
        Booking saved = bookings.add(booking);
        return ResponseEntity.created(URI.create("/bookings/" + saved.id())).build();
    }

    @PutMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void change(@PathVariable int id, @RequestBody Booking booking) {
        bookings.save(id, booking);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable int id) {
        bookings.deleteById(id);
    }
}

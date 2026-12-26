package club.lab57;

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
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** The bookings of the courts. */
@RestController
public class BookingController {

    /** What a request brings to create or change a booking. */
    public record BookingForm(int memberId, int court) {
    }

    private final BookingRepository bookings;

    public BookingController(BookingRepository bookings) {
        this.bookings = bookings;
    }

    @GetMapping("/bookings")
    public List<Booking> all() {
        return bookings.findAll();
    }

    @GetMapping("/bookings/{id}")
    public Booking one(@PathVariable int id) {
        return bookings.findById(id).orElseThrow();
    }

    @PostMapping("/bookings")
    public ResponseEntity<Booking> create(@RequestBody BookingForm form) {
        Booking booking = bookings.save(new Booking(form.memberId(), form.court()));
        return ResponseEntity.created(URI.create("/bookings/" + booking.getId())).body(booking);
    }

    @PutMapping("/bookings/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void change(@PathVariable int id, @RequestBody BookingForm form) {
        Booking booking = one(id);
        booking.change(form.memberId(), form.court());
        bookings.save(booking);
    }

    @DeleteMapping("/bookings/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable int id) {
        bookings.delete(one(id));
    }
}

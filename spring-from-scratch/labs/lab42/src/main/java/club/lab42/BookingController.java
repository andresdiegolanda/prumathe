package club.lab42;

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

/** One method for each thing that can be done with the bookings. */
@RestController
@RequestMapping("/bookings")
public class BookingController {

    private final BookingRepository bookings;

    public BookingController(BookingRepository bookings) {
        this.bookings = bookings;
    }

    @GetMapping
    public List<Booking> all() {
        return bookings.all();
    }

    @GetMapping("/{id}")
    public Booking one(@PathVariable int id) {
        return bookings.find(id).orElseThrow(() -> new BookingNotFoundException(id));
    }

    /** 201, and the address of the new booking in the header Location. */
    @PostMapping
    public ResponseEntity<Void> create(@RequestBody Booking booking) {
        Booking saved = bookings.add(booking.memberId(), booking.court());
        return ResponseEntity.created(URI.create("/bookings/" + saved.id())).build();
    }

    /** The id is the one of the address, whatever the body says. */
    @PutMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void change(@PathVariable int id, @RequestBody Booking booking) {
        if (!bookings.replace(new Booking(id, booking.memberId(), booking.court()))) {
            throw new BookingNotFoundException(id);
        }
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void cancel(@PathVariable int id) {
        if (!bookings.remove(id)) {
            throw new BookingNotFoundException(id);
        }
    }
}

package club.lab42;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** A first draft of two methods, at another address. It never says which status to answer. */
@RestController
@RequestMapping("/draft/bookings")
public class DraftController {

    private final BookingRepository bookings;

    public DraftController(BookingRepository bookings) {
        this.bookings = bookings;
    }

    /** When there is no booking, orElseThrow throws a NoSuchElementException, a class of Java. */
    @GetMapping("/{id}")
    public Booking one(@PathVariable int id) {
        return bookings.find(id).orElseThrow();
    }

    @PutMapping("/{id}")
    public void change(@PathVariable int id, @RequestBody Booking booking) {
        bookings.replace(new Booking(id, booking.memberId(), booking.court()));
    }
}

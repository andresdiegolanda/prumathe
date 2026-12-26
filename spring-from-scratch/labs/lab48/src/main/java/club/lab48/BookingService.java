package club.lab48;

import java.util.Optional;
import org.springframework.stereotype.Service;

/** The layer in the middle: it knows the rules of the club, and nothing about HTTP or SQL. */
@Service
public class BookingService {

    private final BookingRepository bookings;

    public BookingService(BookingRepository bookings) {
        this.bookings = bookings;
    }

    public Optional<Booking> find(long id) {
        return bookings.findById(id);
    }

    /** A court is free while nobody has booked it. */
    public boolean isFree(int court) {
        return bookings.findByCourt(court).isEmpty();
    }
}

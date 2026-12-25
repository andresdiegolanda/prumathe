package club.lab09.app.bookings;

import java.time.Clock;
import java.time.LocalDate;
import org.springframework.stereotype.Service;

/** Books a court for today. The annotation brings the name of the bean, and the day comes from a clock. */
@Service("frontDesk")
public class BookingService {

    private final Clock clock;

    public BookingService(Clock clock) {
        this.clock = clock;
    }

    public String book(String court) {
        return court + ", " + LocalDate.now(clock);
    }
}

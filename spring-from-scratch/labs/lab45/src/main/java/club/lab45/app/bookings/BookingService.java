package club.lab45.app.bookings;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/** The bookings of the club, in memory. It asks for two things that it does not create. */
@Service
public class BookingService {

    private final List<Booking> bookings = List.of(new Booking(1, 1, 2), new Booking(2, 3, 1));
    private final ObjectMapper mapper; // from Jackson: writes objects as JSON
    private final String club;

    public BookingService(ObjectMapper mapper, @Value("${club.name:(no name)}") String club) {
        this.mapper = mapper;
        this.club = club;
    }

    public String report() {
        return club + ", bookings: " + bookings.size();
    }

    public Booking find(int id) {
        return bookings.stream().filter(booking -> booking.id() == id).findFirst().orElseThrow();
    }

    public String json(int id) {
        try {
            return mapper.writeValueAsString(find(id));
        } catch (JsonProcessingException e) {
            throw new IllegalStateException(e);
        }
    }
}

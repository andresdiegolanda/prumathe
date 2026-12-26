package club.lab42;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentSkipListMap;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.stereotype.Repository;

/** The bookings, in memory: each time the application starts, there are two. */
@Repository
public class BookingRepository {

    private final Map<Integer, Booking> bookings = new ConcurrentSkipListMap<>();
    private final AtomicInteger lastId = new AtomicInteger();

    public BookingRepository() {
        add(1, 2); // Ana, court 2
        add(3, 1); // Carla, court 1
    }

    public List<Booking> all() {
        return List.copyOf(bookings.values());
    }

    public Optional<Booking> find(int id) {
        return Optional.ofNullable(bookings.get(id));
    }

    /** The id is chosen here, not by who asks. */
    public Booking add(int memberId, int court) {
        Booking booking = new Booking(lastId.incrementAndGet(), memberId, court);
        bookings.put(booking.id(), booking);
        return booking;
    }

    /** False when there is no booking with that id. */
    public boolean replace(Booking booking) {
        return bookings.replace(booking.id(), booking) != null;
    }

    /** False when there is no booking with that id. */
    public boolean remove(int id) {
        return bookings.remove(id) != null;
    }
}

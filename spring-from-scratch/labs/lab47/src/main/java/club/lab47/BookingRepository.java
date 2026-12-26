package club.lab47;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentSkipListMap;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.stereotype.Repository;

/** Keeps the bookings in memory. It starts with two: Ana on court 2, and Carla on court 1. */
@Repository
public class BookingRepository {

    private final Map<Integer, Booking> bookings = new ConcurrentSkipListMap<>();
    private final AtomicInteger lastId = new AtomicInteger();

    public BookingRepository() {
        add(new Booking(null, 1, 2));
        add(new Booking(null, 3, 1));
    }

    public List<Booking> findAll() {
        return List.copyOf(bookings.values());
    }

    public Optional<Booking> findById(int id) {
        return Optional.ofNullable(bookings.get(id));
    }

    /** Keeps a new booking, with the next id. */
    public Booking add(Booking booking) {
        return save(lastId.incrementAndGet(), booking);
    }

    public Booking save(int id, Booking booking) {
        Booking saved = new Booking(id, booking.memberId(), booking.court());
        bookings.put(id, saved);
        return saved;
    }

    public void deleteById(int id) {
        bookings.remove(id);
    }
}

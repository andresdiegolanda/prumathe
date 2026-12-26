package club.lab55;

import io.micrometer.core.instrument.Gauge;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.Timer;
import java.util.Collection;
import java.util.Map;
import java.util.concurrent.ConcurrentSkipListMap;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.stereotype.Service;

/** Keeps the bookings in memory, and measures three things about them. */
@Service
public class BookingService {

    private final Map<Integer, Booking> bookings = new ConcurrentSkipListMap<>();
    private final AtomicInteger lastId = new AtomicInteger();
    private final MeterRegistry registry;
    private final Timer timer;

    public BookingService(MeterRegistry registry) {
        this.registry = registry;
        this.timer = Timer.builder("club.bookings.time").register(registry);
        // Nobody updates a gauge: it asks the map for its size each time it is read.
        Gauge.builder("club.bookings.now", bookings, Map::size).register(registry);

        save(1, 2); // Ana, court 2. The two that were already there are not counted.
        save(3, 1); // Carla, court 1
    }

    public Booking book(int memberId, int court) {
        Booking booking = timer.record(() -> save(memberId, court));
        registry.counter("club.bookings.made", "court", String.valueOf(court)).increment();
        return booking;
    }

    /** Returns false if there was no such booking. It does not touch any metric. */
    public boolean cancel(int id) {
        return bookings.remove(id) != null;
    }

    public Collection<Booking> all() {
        return bookings.values();
    }

    private Booking save(int memberId, int court) {
        Booking booking = new Booking(lastId.incrementAndGet(), memberId, court);
        bookings.put(booking.id(), booking);
        return booking;
    }
}

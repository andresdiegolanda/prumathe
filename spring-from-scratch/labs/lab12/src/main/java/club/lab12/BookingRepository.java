package club.lab12;

import java.util.List;

/** Keeps the bookings. Here they are in memory, and it starts with two. */
public class BookingRepository {

    private List<Booking> saved = List.of(new Booking("Court 1", "Ana"), new Booking("Court 2", "Bruno"));

    public List<Booking> findToday() {
        return saved;
    }

    public void saveAll(List<Booking> bookings) {
        saved = List.copyOf(bookings);
    }
}

package club.lab09.app.bookings;

import java.util.ArrayDeque;
import java.util.Queue;

/** Who waits for a court. It has no mark, so the scan leaves it where it is. */
public class WaitingList {

    private final Queue<String> names = new ArrayDeque<>();

    public void add(String name) {
        names.add(name);
    }

    public String next() {
        return names.poll();
    }
}

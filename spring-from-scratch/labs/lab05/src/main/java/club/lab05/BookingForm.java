package club.lab05;

import java.util.ArrayList;
import java.util.List;

/** The form of one booking. It keeps what is written on it, so it is not for sharing. */
public class BookingForm {

    private final List<String> lines = new ArrayList<>();

    public void write(String line) {
        lines.add(line);
    }

    public List<String> lines() {
        return List.copyOf(lines);
    }
}

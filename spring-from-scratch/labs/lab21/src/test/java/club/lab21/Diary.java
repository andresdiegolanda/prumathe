package club.lab21;

import java.util.ArrayList;
import java.util.List;

/** Prints each line, and remembers it so that an experiment can check the order. */
class Diary {

    private static final List<String> LINES = new ArrayList<>();

    static void write(String line) {
        System.out.println(line);
        LINES.add(line);
    }

    static void clear() {
        LINES.clear();
    }

    static List<String> lines() {
        return List.copyOf(LINES);
    }
}

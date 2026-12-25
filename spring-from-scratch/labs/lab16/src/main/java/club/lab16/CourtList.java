package club.lab16;

import java.util.ArrayList;
import java.util.List;

/** The courts of the club. It starts empty: somebody has to fill it. */
public class CourtList {

    private final List<String> names = new ArrayList<>();

    public CourtList() {
        System.out.println("courtList created: empty");
    }

    public void add(String name) {
        names.add(name);
    }

    public int size() {
        return names.size();
    }
}

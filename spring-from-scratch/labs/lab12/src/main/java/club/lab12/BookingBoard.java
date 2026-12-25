package club.lab12;

import java.util.ArrayList;
import java.util.List;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;

import org.springframework.beans.factory.annotation.Autowired;

/** The board at the entrance of the club: it shows the bookings of the day. */
public class BookingBoard {

    @Autowired
    private BookingRepository repository;

    private List<Booking> today = new ArrayList<>();
    private int saves;

    public BookingBoard() {
        System.out.println("constructor: is the repository null? " + (repository == null));
    }

    /** The container calls it once, when this object already has what it asked for. */
    @PostConstruct
    void load() {
        System.out.println("load(): is the repository null? " + (repository == null));
        today = new ArrayList<>(repository.findToday());
    }

    /** The container calls it when it closes. */
    @PreDestroy
    void save() {
        saves++;
        repository.saveAll(today);
        System.out.println("save(): " + today.size() + " bookings saved");
    }

    public void add(Booking booking) {
        today.add(booking);
    }

    public int size() {
        return today.size();
    }

    /** How many times save() ran. */
    public int saves() {
        return saves;
    }
}

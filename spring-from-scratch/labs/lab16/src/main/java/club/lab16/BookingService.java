package club.lab16;

/** Counts the courts when it is created. It needs the loader to run first, and its code cannot say it. */
public class BookingService {

    private final int courtCount;

    public BookingService(CourtList courts) {
        this.courtCount = courts.size();
        System.out.println("bookingService created: it sees " + courtCount + " courts");
    }
}

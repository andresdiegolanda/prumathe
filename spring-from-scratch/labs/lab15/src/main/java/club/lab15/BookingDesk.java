package club.lab15;

/** A class without an interface. Two methods with the same body: only one of them is final. */
public class BookingDesk {

    private final String court;

    public BookingDesk(String court) {
        this.court = court;
    }

    public String court() {
        return court;
    }

    public final String finalCourt() {
        return court;
    }
}

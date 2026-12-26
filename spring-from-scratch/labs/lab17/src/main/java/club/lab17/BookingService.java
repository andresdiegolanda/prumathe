package club.lab17;

/** Books the court, and nothing else. */
public class BookingService {

    public void book(String member) {
        System.out.println("booked: " + member);
    }

    public void cancel(String member) {
        System.out.println("cancelled: " + member);
    }
}

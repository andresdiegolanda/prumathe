package club.lab17;

/** Books the court. One of its two methods does not have the line of the log. */
public class BookingsWithLog {

    public void book(String member) {
        System.out.println("log: book");
        System.out.println("booked: " + member);
    }

    public void cancel(String member) {
        System.out.println("cancelled: " + member);
    }
}

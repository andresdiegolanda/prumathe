package club.lab17;

/** Collects the fees. The first line of its method is about the log, not about fees. */
public class FeesWithLog {

    public void pay(String member) {
        System.out.println("log: pay");
        System.out.println("paid: " + member);
    }
}

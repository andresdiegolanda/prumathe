package club.lab21;

/** The till of the club: it adds up the fees that it collects. */
public class Treasury {

    private int total;

    public void collect(Fee fee) {
        if (fee.amount() <= 0) {
            throw new IllegalArgumentException("Not a valid amount: " + fee.amount());
        }
        total += fee.amount();
    }

    public int total() {
        return total;
    }
}

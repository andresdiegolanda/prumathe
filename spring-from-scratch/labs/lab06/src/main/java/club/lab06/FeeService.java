package club.lab06;

/** Receives its two values in the constructor, and does not know where they come from. */
public class FeeService {

    private final int amount;
    private final String currency;

    public FeeService(int amount, String currency) {
        this.amount = amount;
        this.currency = currency;
    }

    public String describe() {
        return "Monthly fee: " + amount + " " + currency;
    }
}

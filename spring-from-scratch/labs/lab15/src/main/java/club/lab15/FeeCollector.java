package club.lab15;

/** Another bean. It receives the fee service, so its calls go from one object to another. */
public class FeeCollector {

    private final FeeService fees;

    public FeeCollector(FeeService fees) {
        this.fees = fees;
    }

    public void collect(String first, String second) {
        fees.pay(first);
        fees.pay(second);
    }
}

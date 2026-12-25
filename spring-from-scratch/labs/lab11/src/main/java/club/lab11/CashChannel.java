package club.lab11;

/** Collects in cash. */
public class CashChannel implements PaymentChannel {

    @Override
    public String collect(Fee fee) {
        return fee.member() + " pays " + fee.amount() + " in cash";
    }
}

package club.lab11;

/** Collects by card. */
public class CardChannel implements PaymentChannel {

    @Override
    public String collect(Fee fee) {
        return fee.member() + " pays " + fee.amount() + " by card";
    }
}

package club.lab30;

/** The bank says no to a card. Checked: whoever calls has to deal with it. */
public class PaymentRejectedException extends Exception {

    public PaymentRejectedException(String message) {
        super(message);
    }
}

package club.lab57;

/** The bank answered, and said no. */
public class PaymentRejectedException extends Exception {

    public PaymentRejectedException(String message) {
        super(message);
    }
}

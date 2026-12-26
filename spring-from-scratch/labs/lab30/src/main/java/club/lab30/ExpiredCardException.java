package club.lab30;

/** One reason to reject a payment. It is also a PaymentRejectedException. */
public class ExpiredCardException extends PaymentRejectedException {

    public ExpiredCardException(String message) {
        super(message);
    }
}

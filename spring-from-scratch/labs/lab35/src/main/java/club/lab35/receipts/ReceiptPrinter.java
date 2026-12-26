package club.lab35.receipts;

/** Writes the receipt of a payment. It knows nothing about Spring. */
public class ReceiptPrinter {

    private final String footer;

    public ReceiptPrinter(String footer) {
        this.footer = footer;
    }

    public String print(Payment payment) {
        return payment.member() + " paid " + payment.amount() + " EUR. " + footer;
    }
}

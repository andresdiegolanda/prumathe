package club.lab11;

/** A way to collect a payment. The club has two. */
public interface PaymentChannel {

    String collect(Fee fee);
}

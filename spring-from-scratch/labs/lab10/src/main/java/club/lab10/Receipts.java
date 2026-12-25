package club.lab10;

/** Sends the receipt of a payment. The club can work without it. */
public interface Receipts {

    String send(String member);
}

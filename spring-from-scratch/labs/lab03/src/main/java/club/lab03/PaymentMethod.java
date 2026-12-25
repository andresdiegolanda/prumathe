package club.lab03;

/** A way of paying a fee. The club accepts two. */
public interface PaymentMethod {

    String pay(String member, int amount);
}

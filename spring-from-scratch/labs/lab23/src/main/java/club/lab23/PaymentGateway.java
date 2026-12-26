package club.lab23;

/** Charges a member. */
public interface PaymentGateway {

    String charge(String member, String amount);
}

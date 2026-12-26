package club.lab57;

/** Whoever charges the card of a member. */
public interface PaymentGateway {

    void charge(int memberId, int amount) throws PaymentRejectedException;

    /** One word: ready, maintenance, broken... */
    String howAreYou();
}

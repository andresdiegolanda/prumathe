package club.lab23;

/** In the real club it would charge the card of the member. Here it only says so. */
public class CardGateway implements PaymentGateway {

    @Override
    public String charge(String member, String amount) {
        return "card: " + member + " pays " + amount;
    }
}

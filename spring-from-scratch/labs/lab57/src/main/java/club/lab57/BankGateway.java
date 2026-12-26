package club.lab57;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/** The bank, simulated: Ana can always pay, the card of Bruno has no funds, and the one of Carla gets no answer. */
@Component
public class BankGateway implements PaymentGateway {

    private final String url;
    private int charged;

    public BankGateway(@Value("${club.gateway.url}") String url) {
        this.url = url;
    }

    @Override
    public void charge(int memberId, int amount) throws PaymentRejectedException {
        switch (memberId) {
            case 2 -> throw new PaymentRejectedException("The card has no funds");
            case 3 -> throw new GatewayDownException("No answer from " + url);
            default -> charged += amount;
        }
    }

    @Override
    public String howAreYou() {
        return "ready";
    }

    /** All the money that the bank took from the cards. */
    public int charged() {
        return charged;
    }
}

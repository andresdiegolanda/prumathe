package club.lab57;

import org.springframework.stereotype.Component;

/** Says yes to everything and charges nobody: for whoever is learning to use the till. */
@Component
public class PracticeGateway implements PaymentGateway {

    @Override
    public void charge(int memberId, int amount) {
        // no card is touched
    }

    @Override
    public String howAreYou() {
        return "practice";
    }
}

package club.lab23;

/** Answers like the other one, and never charges anybody. */
public class PracticeGateway implements PaymentGateway {

    @Override
    public String charge(String member, String amount) {
        return "practice: " + member + " pays " + amount;
    }
}

package club.lab30;

/** A pretend bank: what happens depends only on who pays. */
public class PaymentGateway {

    public void charge(String member) throws PaymentRejectedException {
        switch (member) {
            case "Bruno" -> throw new PaymentRejectedException("no funds");
            case "Carla" -> throw new GatewayDownException("no answer");
            case "Diego" -> throw new ExpiredCardException("expired card");
            default -> { } // the bank accepts
        }
    }
}

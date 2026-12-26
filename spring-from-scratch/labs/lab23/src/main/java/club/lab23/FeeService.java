package club.lab23;

/** Charges the monthly fee, through the gateway and with the values that it was given. */
public class FeeService {

    private final PaymentGateway gateway;
    private final int amount;
    private final String currency;

    public FeeService(PaymentGateway gateway, int amount, String currency) {
        this.gateway = gateway;
        this.amount = amount;
        this.currency = currency;
    }

    public String charge(String member) {
        return gateway.charge(member, amount + " " + currency);
    }

    PaymentGateway gateway() {
        return gateway;
    }
}

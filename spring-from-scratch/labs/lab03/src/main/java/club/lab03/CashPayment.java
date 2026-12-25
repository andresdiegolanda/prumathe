package club.lab03;

public class CashPayment implements PaymentMethod {

    @Override
    public String pay(String member, int amount) {
        return member + " pays " + amount + " in cash";
    }
}

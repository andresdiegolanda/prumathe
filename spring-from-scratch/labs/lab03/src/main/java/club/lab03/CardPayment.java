package club.lab03;

public class CardPayment implements PaymentMethod {

    @Override
    public String pay(String member, int amount) {
        return member + " pays " + amount + " by card";
    }
}

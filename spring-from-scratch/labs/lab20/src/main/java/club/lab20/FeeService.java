package club.lab20;

/** Collects the fees of the members. It returns a receipt, or throws if the amount makes no sense. */
public class FeeService {

    public String pay(String member, int amount) {
        System.out.println("pay runs");
        if (amount <= 0) {
            throw new IllegalArgumentException("amount: " + amount);
        }
        return "receipt for " + member;
    }
}

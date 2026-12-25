package club.lab14;

/** Your object. It knows nothing about post processors. */
public class ClubFeeService implements FeeService {

    private int amount = 10;

    public ClubFeeService() {
        System.out.println("feeService: created");
    }

    public void setAmount(int amount) {
        this.amount = amount;
    }

    /** The initialization method: ClubConfig names it in initMethod. */
    public void open() {
        System.out.println("feeService: open()");
    }

    @Override
    public void charge(String member) {
        System.out.println(member + " pays " + amount);
    }
}

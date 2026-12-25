package club.lab15;

/** The real object. It knows nothing about proxies. */
public class ClubFeeService implements FeeService {

    @Override
    public void pay(String member) {
        System.out.println("paid: " + member);
    }

    @Override
    public void payBoth(String first, String second) {
        this.pay(first); // "this" is this object, not the proxy
        this.pay(second);
    }
}

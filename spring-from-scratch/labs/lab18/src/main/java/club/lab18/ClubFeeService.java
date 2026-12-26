package club.lab18;

import org.springframework.stereotype.Service;

/** The service. It does not have one line about the aspect. */
@Service("feeService")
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

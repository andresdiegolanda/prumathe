package club.lab31;

import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

/** Collects fees. Its two methods do the same, with a different propagation. */
public class FeeService {

    private final PaymentRepository payments;

    public FeeService(PaymentRepository payments) {
        this.payments = payments;
    }

    /** REQUIRED, the default: joins the transaction that is already there. */
    @Transactional
    public void pay(String member) {
        payments.add(member, 500);
    }

    /** Suspends the transaction that is already there and opens its own. */
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void payApart(String member) {
        payments.add(member, 500);
    }
}

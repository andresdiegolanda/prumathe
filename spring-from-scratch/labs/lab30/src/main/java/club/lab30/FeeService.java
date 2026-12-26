package club.lab30;

import org.springframework.transaction.annotation.Transactional;

/** Five ways to collect the same fee. Only what is around recordAndCharge changes. */
public class FeeService {

    private final Ledger ledger;
    private final PaymentGateway gateway;

    public FeeService(Ledger ledger, PaymentGateway gateway) {
        this.ledger = ledger;
        this.gateway = gateway;
    }

    /** The rule that comes by default. */
    @Transactional
    public void pay(String member) throws PaymentRejectedException {
        recordAndCharge(member);
    }

    /** A checked exception that also undoes. */
    @Transactional(rollbackFor = PaymentRejectedException.class)
    public void payOrUndo(String member) throws PaymentRejectedException {
        recordAndCharge(member);
    }

    /** An unchecked exception that does not undo: the treasurer asks the bank tomorrow. */
    @Transactional(noRollbackFor = GatewayDownException.class)
    public void payAndCheckLater(String member) throws PaymentRejectedException {
        recordAndCharge(member);
    }

    /** Two rules: with an expired card the writes stay; any other rejection undoes them. */
    @Transactional(rollbackFor = PaymentRejectedException.class, noRollbackFor = ExpiredCardException.class)
    public void payWithTwoRules(String member) throws PaymentRejectedException {
        recordAndCharge(member);
    }

    /** The exception does not leave the method. */
    @Transactional
    public void payQuietly(String member) {
        try {
            recordAndCharge(member);
        } catch (PaymentRejectedException | GatewayDownException e) {
            System.out.println("caught inside: " + e.getClass().getSimpleName());
        }
    }

    /** The two writes go first; then the bank, which can fail. */
    private void recordAndCharge(String member) throws PaymentRejectedException {
        ledger.record(member);
        System.out.println("before the charge: " + ledger.of(member));
        gateway.charge(member);
    }
}

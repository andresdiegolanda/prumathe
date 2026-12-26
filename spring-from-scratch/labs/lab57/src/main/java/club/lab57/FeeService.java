package club.lab57;

import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Collects the fees. */
@Service
public class FeeService {

    private final FeeRepository fees;
    private final PaymentRepository payments;
    private final PaymentGateway gateway;

    public FeeService(FeeRepository fees, PaymentRepository payments, PaymentGateway gateway) {
        this.fees = fees;
        this.payments = payments;
        this.gateway = gateway;
    }

    /** Marks the fee as paid, records its payment and charges the card. */
    @Transactional
    public void collect(int feeId) throws PaymentRejectedException {
        Fee fee = fees.findByIdAndPaidFalse(feeId).orElseThrow(NoSuchElementException::new);
        fee.markAsPaid();
        fees.save(fee);
        payments.save(new Payment(fee));
        gateway.charge(fee.getMemberId(), fee.getAmount());
    }

    /** Collects all the pending fees, and returns the numbers of the ones that could not be collected. */
    public List<Integer> collectPending() {
        List<Integer> left = new ArrayList<>();
        for (Fee fee : fees.findByPaidFalseOrderById()) {
            try {
                collect(fee.getId());
            } catch (PaymentRejectedException | GatewayDownException e) {
                left.add(fee.getId()); // the next one may be luckier
            }
        }
        return left;
    }
}

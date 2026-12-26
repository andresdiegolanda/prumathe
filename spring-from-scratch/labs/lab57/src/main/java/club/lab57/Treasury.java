package club.lab57;

import java.util.List;
import org.springframework.stereotype.Service;

/** The end of the month: collect what is pending, and say how it went. */
@Service
public class Treasury {

    /** The numbers of the fees that could not be collected, and how much money the club received this time. */
    public record MonthEnd(List<Integer> left, int collected) {
    }

    private final FeeService feeService;
    private final FeeRepository fees;

    public Treasury(FeeService feeService, FeeRepository fees) {
        this.feeService = feeService;
        this.fees = fees;
    }

    public MonthEnd closeMonth() {
        List<Fee> pending = fees.findByPaidFalseOrderById();
        List<Integer> left = feeService.collectPending();
        int collected = pending.stream().filter(fee -> !left.contains(fee.getId())).mapToInt(Fee::getAmount).sum();
        return new MonthEnd(left, collected);
    }
}

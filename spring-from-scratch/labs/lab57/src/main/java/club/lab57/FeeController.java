package club.lab57;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** The desk of the treasurer: see the fees, collect one, or collect all the pending ones. */
@RestController
public class FeeController {

    private final FeeRepository fees;
    private final FeeService feeService;
    private final Treasury treasury;

    public FeeController(FeeRepository fees, FeeService feeService, Treasury treasury) {
        this.fees = fees;
        this.feeService = feeService;
        this.treasury = treasury;
    }

    @GetMapping("/fees")
    public List<Fee> all() {
        return fees.findAll();
    }

    @PostMapping("/fees/{id}/payment")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void collect(@PathVariable int id) throws PaymentRejectedException {
        feeService.collect(id);
    }

    @PostMapping("/month-end")
    public Treasury.MonthEnd closeMonth() {
        return treasury.closeMonth();
    }
}

package club.lab34;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/** Asks for two values, one key at a time. */
@Service
public class FeeService {

    private final int amount;
    private final String currency;

    public FeeService(
            @Value("${fee.amount}") int amount,
            @Value("${fee.currency}") String currency) {
        this.amount = amount;
        this.currency = currency;
    }

    public String describe() {
        return "Monthly fee: " + amount + " " + currency;
    }
}

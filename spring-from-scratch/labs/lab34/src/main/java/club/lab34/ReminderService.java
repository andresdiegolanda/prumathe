package club.lab34;

import org.springframework.stereotype.Service;

/** Receives the whole group, as it receives any other bean. */
@Service
public class ReminderService {

    private final FeeProperties fee;

    public ReminderService(FeeProperties fee) {
        this.fee = fee;
    }

    public String describe() {
        return "Pay " + fee.getAmount() + " " + fee.getCurrency() + " by day " + fee.getDueDay()
                + ", reminder " + fee.getReminder().toDays() + " days before";
    }
}

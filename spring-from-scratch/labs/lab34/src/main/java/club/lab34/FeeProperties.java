package club.lab34;

import java.time.Duration;
import org.springframework.boot.context.properties.ConfigurationProperties;

/** The keys that start with "fee", together in one object. Boot fills it with the setters. */
@ConfigurationProperties("fee")
public class FeeProperties {

    private int amount;
    private String currency;
    private int dueDay;
    private Duration reminder;

    public int getAmount() {
        return amount;
    }

    public void setAmount(int amount) {
        this.amount = amount;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public int getDueDay() {
        return dueDay;
    }

    public void setDueDay(int dueDay) {
        this.dueDay = dueDay;
    }

    public Duration getReminder() {
        return reminder;
    }

    public void setReminder(Duration reminder) {
        this.reminder = reminder;
    }
}

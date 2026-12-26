package club.lab57;

import javax.persistence.Entity;
import javax.persistence.Id;

/** What a member owes, until it is paid. */
@Entity
public class Fee {

    @Id
    private int id;
    private int memberId;
    private int amount;
    private boolean paid;

    protected Fee() {
        // JPA creates the object with this constructor
    }

    public int getId() {
        return id;
    }

    public int getMemberId() {
        return memberId;
    }

    public int getAmount() {
        return amount;
    }

    public boolean isPaid() {
        return paid;
    }

    public void markAsPaid() {
        paid = true;
    }
}

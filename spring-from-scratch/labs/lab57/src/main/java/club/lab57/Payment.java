package club.lab57;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

/** The record of a fee that was collected. */
@Entity
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private int feeId;
    private int amount;

    protected Payment() {
        // JPA creates the object with this constructor
    }

    public Payment(Fee fee) {
        this.feeId = fee.getId();
        this.amount = fee.getAmount();
    }
}

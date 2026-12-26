package club.lab38;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

/** A fee of a member. Its table is FEE; the queries of the repositories name these fields. */
@Entity
public class Fee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String member;
    private int amount;
    private boolean paid;

    protected Fee() {
        // JPA creates the object with this constructor
    }

    public Fee(String member, int amount, boolean paid) {
        this.member = member;
        this.amount = amount;
        this.paid = paid;
    }

    public Long getId() {
        return id;
    }

    @Override
    public String toString() {
        return member + " " + amount;
    }
}

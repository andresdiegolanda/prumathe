package club.lab57;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

/** A court, booked by a member. */
@Entity
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private int memberId;
    private int court;

    protected Booking() {
        // JPA creates the object with this constructor
    }

    public Booking(int memberId, int court) {
        change(memberId, court);
    }

    public void change(int memberId, int court) {
        this.memberId = memberId;
        this.court = court;
    }

    public Integer getId() {
        return id;
    }

    public int getMemberId() {
        return memberId;
    }

    public int getCourt() {
        return court;
    }
}

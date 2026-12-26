package club.lab48;

import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

/** A court booked by a member. */
@Entity
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private long memberId;
    private int court;

    protected Booking() {
        // JPA creates the object with this constructor
    }

    /** A new booking: the database will give it its number. */
    public Booking(long memberId, int court) {
        this(null, memberId, court);
    }

    public Booking(Long id, long memberId, int court) {
        this.id = id;
        this.memberId = memberId;
        this.court = court;
    }

    public Long getId() {
        return id;
    }

    public long getMemberId() {
        return memberId;
    }

    public int getCourt() {
        return court;
    }
}

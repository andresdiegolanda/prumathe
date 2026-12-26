package club.lab57;

import javax.persistence.Entity;
import javax.persistence.Id;

/** A member of the club. */
@Entity
public class Member {

    @Id
    private int id;
    private String name;

    protected Member() {
        // JPA creates the object with this constructor
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }
}

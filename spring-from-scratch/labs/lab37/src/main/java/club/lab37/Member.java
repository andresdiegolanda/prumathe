package club.lab37;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

/** An entity: each object of this class is one row of the table MEMBER. */
@Entity
@Table(name = "MEMBER")
public class Member {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // the database gives the number
    private Long id;

    @Column(name = "NAME", nullable = false) // without the name, the column would be FULL_NAME
    private String fullName;

    /** JPA creates the object with this constructor, and then fills its fields. */
    protected Member() {
    }

    public Member(String fullName) {
        this.fullName = fullName;
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }
}

package club.lab41;

import java.util.List;
import org.springframework.stereotype.Repository;

/** The members, in memory. The three controllers of members ask this bean. */
@Repository
public class MemberStore {

    private final List<Member> members =
            List.of(new Member(1, "Ana"), new Member(2, "Bruno"), new Member(3, "Carla"));

    public List<Member> all() {
        return members;
    }

    /** The member with that id, or null. */
    public Member byId(int id) {
        return members.stream().filter(member -> member.id() == id).findFirst().orElse(null);
    }
}

package club.lab10;

import java.util.Map;
import org.springframework.stereotype.Repository;

/** The members of the club, kept in a map. It is the only candidate for a MemberRepository. */
@Repository("memberRepository")
public class InMemoryMemberRepository implements MemberRepository {

    private final Map<Integer, Member> members = Map.of(
            1, new Member(1, "Ana"),
            2, new Member(2, "Bruno"));

    @Override
    public Member findById(int id) {
        return members.get(id);
    }
}

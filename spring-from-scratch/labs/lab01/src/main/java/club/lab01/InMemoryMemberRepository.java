package club.lab01;

import java.util.Map;

/** The members of the club, kept in a map. */
public class InMemoryMemberRepository implements MemberRepository {

    private final Map<Integer, Member> members = Map.of(
            1, new Member(1, "Ana"),
            2, new Member(2, "Bruno"));

    @Override
    public Member findById(int id) {
        return members.get(id);
    }
}

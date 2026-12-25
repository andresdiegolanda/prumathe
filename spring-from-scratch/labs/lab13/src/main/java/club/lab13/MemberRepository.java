package club.lab13;

import java.util.List;

/** The members of the club. It prints nothing: the bean to follow is FeeService. */
public class MemberRepository {

    private final List<String> names;

    public MemberRepository(String... names) {
        this.names = List.of(names);
    }

    public int count() {
        return names.size();
    }
}

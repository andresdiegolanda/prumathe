package club.lab27;

import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;

/** The members of the club, in the table member. */
public class MemberRepository {

    private final JdbcTemplate jdbc;

    public MemberRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public void add(int id, String name) {
        jdbc.update("INSERT INTO member (id, name) VALUES (?, ?)", id, name);
    }

    /** The names of the members, in the order of their numbers. */
    public List<String> names() {
        return jdbc.queryForList("SELECT name FROM member ORDER BY id", String.class);
    }
}

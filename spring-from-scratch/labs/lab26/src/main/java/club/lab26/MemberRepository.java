package club.lab26;

import org.springframework.jdbc.core.JdbcTemplate;

/** The same INSERT with JdbcTemplate: no method declares an exception. */
public class MemberRepository {

    private final JdbcTemplate jdbc;

    public MemberRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public void add(int id, String name) {
        jdbc.update("INSERT INTO MEMBER (ID, NAME) VALUES (?, ?)", id, name);
    }

    /** The table is called MEMBER: this name is wrong on purpose. */
    public int count() {
        return jdbc.queryForObject("SELECT COUNT(*) FROM MEMBERS", Integer.class);
    }

    /** queryForObject expects exactly one row. */
    public int idOf(String name) {
        return jdbc.queryForObject("SELECT ID FROM MEMBER WHERE NAME = ?", Integer.class, name);
    }

    public void addFee(int id, int memberId, int amount) {
        jdbc.update("INSERT INTO FEE (ID, MEMBER_ID, AMOUNT) VALUES (?, ?, ?)", id, memberId, amount);
    }
}

package club.lab24;

import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;

/** The queries of the club with JdbcTemplate: each method is its SQL and what it expects back. */
public class ClubRepository {

    private final JdbcTemplate jdbc;

    public ClubRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    /** One column, any number of rows: a list of values. */
    public List<String> memberNames() {
        return jdbc.queryForList("SELECT name FROM member ORDER BY id", String.class);
    }

    /** One column, exactly one row: a value. */
    public String memberName(int id) {
        return jdbc.queryForObject("SELECT name FROM member WHERE id = ?", String.class, id);
    }

    /** A count is also one row with one column. */
    public int countFees(int memberId) {
        return jdbc.queryForObject("SELECT COUNT(*) FROM fee WHERE member_id = ?", Integer.class, memberId);
    }

    /** Several columns, exactly one row: a map, with the name of each column as its key. */
    public Map<String, Object> fee(int id) {
        return jdbc.queryForMap("SELECT id, amount, paid FROM fee WHERE id = ?", id);
    }

    /** Several columns, any number of rows: a list with a map for each row. */
    public List<Map<String, Object>> feesOf(int memberId) {
        return jdbc.queryForList("SELECT id, amount FROM fee WHERE member_id = ? ORDER BY id", memberId);
    }

    /** INSERT, UPDATE and DELETE go through update, which returns how many rows it touched. */
    public int addPayment(int id, int feeId, int amount) {
        return jdbc.update("INSERT INTO payment (id, fee_id, amount) VALUES (?, ?, ?)", id, feeId, amount);
    }

    public int markAsPaid(int feeId) {
        return jdbc.update("UPDATE fee SET paid = TRUE WHERE id = ?", feeId);
    }

    /** The name goes as a parameter: for the database it is always a value. */
    public int countByName(String name) {
        return jdbc.queryForObject("SELECT COUNT(*) FROM member WHERE name = ?", Integer.class, name);
    }

    /** Never do this: the name becomes a part of the SQL. */
    public int countByNameGlued(String name) {
        return jdbc.queryForObject("SELECT COUNT(*) FROM member WHERE name = '" + name + "'", Integer.class);
    }
}

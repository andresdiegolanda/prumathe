package club.lab27;

import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;

/** The fees that are still to be paid, in the table FEE. */
public class FeeRepository {

    private final JdbcTemplate jdbc;

    public FeeRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public void add(String member, int amount) {
        jdbc.update("INSERT INTO FEE (MEMBER, AMOUNT) VALUES (?, ?)", member, amount);
    }

    /** Who owes a fee, in the order in which the fees were added. */
    public List<String> members() {
        return jdbc.queryForList("SELECT MEMBER FROM FEE ORDER BY ID", String.class);
    }
}

package club.lab25;

import java.io.PrintStream;
import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;

/** The same SELECT, with three callbacks. */
public class FeeRepository {

    /** Each fee, with the name of its member: the column is called "member" in the result. */
    static final String FEES = "SELECT fee.id, member.name AS member, fee.amount"
            + " FROM fee JOIN member ON member.id = fee.member_id";

    static final String ALL = FEES + " ORDER BY fee.id";

    private final JdbcTemplate jdbc;

    public FeeRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    /** RowMapper: a list with one object for each row. */
    public List<Fee> findAll() {
        return jdbc.query(ALL, new FeeRowMapper());
    }

    /** ResultSetExtractor: one object for the whole result. */
    public Map<String, Integer> totalByMember() {
        return jdbc.query(ALL, new TotalByMember());
    }

    /** RowCallbackHandler: something is done with each row, and nothing comes back. */
    public void export(PrintStream out) {
        jdbc.query(ALL, rs -> {
            out.println(rs.getInt("id") + ";" + rs.getString("member") + ";" + rs.getInt("amount"));
        });
    }
}

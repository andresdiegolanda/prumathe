package club.lab30;

import org.springframework.jdbc.core.JdbcTemplate;

/** The two tables of the club: the fees and the payments. */
public class Ledger {

    private final JdbcTemplate jdbc;

    public Ledger(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    /** Two writes: the fee is marked as paid, and the payment is recorded. */
    public void record(String member) {
        jdbc.update("update fee set status = 'paid' where member = ?", member);
        jdbc.update("insert into payment (member) values (?)", member);
    }

    /** What the tables say about a member, for example "fee paid, payments: 1". */
    public String of(String member) {
        String status = jdbc.queryForObject("select status from fee where member = ?", String.class, member);
        Integer payments = jdbc.queryForObject("select count(*) from payment where member = ?", Integer.class, member);
        return "fee " + status + ", payments: " + payments;
    }
}

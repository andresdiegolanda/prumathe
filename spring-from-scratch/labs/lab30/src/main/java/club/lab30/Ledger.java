package club.lab30;

import org.springframework.jdbc.core.JdbcTemplate;

/** Writes and reads the fees and the payments. Whoever pays in this lab owes only one fee. */
public class Ledger {

    private static final String FEE_OF_MEMBER =
            " FROM fee JOIN member ON member.id = fee.member_id WHERE member.name = ?";

    private final JdbcTemplate jdbc;

    public Ledger(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    /** Two writes: the fee is marked as paid, and the payment is recorded. */
    public void record(String member) {
        jdbc.update("UPDATE fee SET paid = TRUE WHERE id = (SELECT fee.id" + FEE_OF_MEMBER + ")", member);
        jdbc.update("INSERT INTO payment (fee_id, amount) SELECT fee.id, fee.amount" + FEE_OF_MEMBER, member);
    }

    /** What the tables say about a member, for example "fee paid, payments: 1". */
    public String of(String member) {
        boolean paid = jdbc.queryForObject("SELECT fee.paid" + FEE_OF_MEMBER, Boolean.class, member);
        int payments = jdbc.queryForObject(
                "SELECT COUNT(*) FROM payment WHERE fee_id = (SELECT fee.id" + FEE_OF_MEMBER + ")", Integer.class, member);
        return "fee " + (paid ? "paid" : "pending") + ", payments: " + payments;
    }
}

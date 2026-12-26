package club.lab29;

import org.springframework.jdbc.core.JdbcTemplate;

/** The INSERT of a payment, for the first fee of a member. It says nothing about transactions. */
final class Payments {

    private Payments() {
    }

    static void insert(JdbcTemplate jdbc, String member) {
        jdbc.update("INSERT INTO payment (fee_id, amount)"
                + " SELECT fee.id, fee.amount FROM fee JOIN member ON member.id = fee.member_id"
                + " WHERE member.name = ? ORDER BY fee.id LIMIT 1", member);
    }
}

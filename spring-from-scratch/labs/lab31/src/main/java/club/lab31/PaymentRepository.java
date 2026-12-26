package club.lab31;

import org.springframework.jdbc.core.JdbcTemplate;

/** Writes and counts payments. It says nothing about transactions. */
public class PaymentRepository {

    private static final String FEES_OF_MEMBER =
            " FROM fee JOIN member ON member.id = fee.member_id WHERE member.name = ?";

    private final JdbcTemplate jdbcTemplate;

    public PaymentRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    /** A payment for the first fee of the member. */
    public void add(String member, int amount) {
        jdbcTemplate.update("INSERT INTO payment (fee_id, amount) SELECT MIN(fee.id), ?" + FEES_OF_MEMBER, amount, member);
    }

    public int countOf(String member) {
        return jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM payment WHERE fee_id IN (SELECT fee.id" + FEES_OF_MEMBER + ")", Integer.class, member);
    }
}

package club.lab31;

import org.springframework.jdbc.core.JdbcTemplate;

/** Writes and counts payments. It says nothing about transactions. */
public class PaymentRepository {

    private final JdbcTemplate jdbcTemplate;

    public PaymentRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public void add(String member, int amount) {
        jdbcTemplate.update("INSERT INTO payment (member, amount) VALUES (?, ?)", member, amount);
    }

    public int countOf(String member) {
        return jdbcTemplate.queryForObject("SELECT COUNT(*) FROM payment WHERE member = ?", Integer.class, member);
    }
}

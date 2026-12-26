package club.lab28;

import org.springframework.jdbc.core.JdbcTemplate;

/** Collects a fee with two writes, and nothing says that they go together. */
public class LooseFeeService {

    private final JdbcTemplate jdbc;

    public LooseFeeService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public void charge(int feeId, String receipt) {
        jdbc.update("UPDATE fee SET paid = TRUE WHERE id = ?", feeId);
        jdbc.update("INSERT INTO payment (fee_id, amount, receipt) SELECT id, amount, ? FROM fee WHERE id = ?",
                receipt, feeId);
    }
}

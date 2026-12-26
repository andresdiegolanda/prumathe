package club.lab28;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;

/** The same two writes as LooseFeeService. The only difference is the annotation. */
public class FeeService {

    private final JdbcTemplate jdbc;

    public FeeService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Transactional
    public void charge(int feeId, String receipt) {
        jdbc.update("UPDATE fee SET paid = TRUE WHERE id = ?", feeId);
        jdbc.update("INSERT INTO payment (fee_id, amount, receipt) SELECT id, amount, ? FROM fee WHERE id = ?",
                receipt, feeId);
    }
}

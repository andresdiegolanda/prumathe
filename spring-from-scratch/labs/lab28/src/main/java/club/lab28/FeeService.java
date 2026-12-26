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
        jdbc.update("UPDATE FEE SET PAID = TRUE WHERE ID = ?", feeId);
        jdbc.update("INSERT INTO PAYMENT VALUES (?, ?)", receipt, feeId);
    }
}

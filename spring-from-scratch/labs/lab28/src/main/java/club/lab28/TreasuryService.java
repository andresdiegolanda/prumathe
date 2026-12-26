package club.lab28;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;

/** The annotation on the class holds for its public methods. One of them has its own. */
@Transactional
public class TreasuryService {

    private final JdbcTemplate jdbc;

    public TreasuryService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public void newMonth() {
        System.out.println("newMonth: " + CurrentTransaction.describe());
        jdbc.update("UPDATE fee SET paid = FALSE");
    }

    @Transactional(readOnly = true)
    public int unpaidFees() {
        System.out.println("unpaidFees: " + CurrentTransaction.describe());
        return jdbc.queryForObject("SELECT COUNT(*) FROM fee WHERE NOT paid", Integer.class);
    }
}

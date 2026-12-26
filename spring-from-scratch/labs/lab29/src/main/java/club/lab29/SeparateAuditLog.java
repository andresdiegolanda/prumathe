package club.lab29;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

public class SeparateAuditLog implements AuditLog {

    private final JdbcTemplate jdbc;

    public SeparateAuditLog(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    @Override
    public void record(String member) {
        System.out.println("record runs in: " + Transactions.current());
        jdbc.update("INSERT INTO audit (member) VALUES (?)", member);
    }
}

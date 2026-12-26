package club.lab29;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;

public class JoinedAuditLog implements AuditLog {

    private final JdbcTemplate jdbc;

    public JoinedAuditLog(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    // Nothing in brackets: the propagation is REQUIRED.
    @Transactional
    @Override
    public void record(String member) {
        System.out.println("record runs in: " + Transactions.current());
        jdbc.update("INSERT INTO audit (member) VALUES (?)", member);
    }
}

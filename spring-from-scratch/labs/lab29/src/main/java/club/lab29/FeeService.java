package club.lab29;

import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;

/** Charges a fee. It does not know which AuditLog it has. */
public class FeeService {

    private final JdbcTemplate jdbc;
    private final AuditLog audit;

    public FeeService(JdbcTemplate jdbc, AuditLog audit) {
        this.jdbc = jdbc;
        this.audit = audit;
    }

    @Transactional
    public void charge(String member) {
        System.out.println("charge runs in: " + Transactions.current());
        jdbc.update("INSERT INTO payment (member) VALUES (?)", member);
        audit.record(member);
        CardReader.charge(member);
    }

    /** The same, but a problem in the audit log should not stop the charge. */
    @Transactional
    public void chargeEvenIfLogFails(String member) {
        System.out.println("charge runs in: " + Transactions.current());
        jdbc.update("INSERT INTO payment (member) VALUES (?)", member);
        try {
            audit.record(member);
        } catch (DataAccessException e) {
            System.out.println("the log failed, the charge goes on");
        }
        CardReader.charge(member);
    }
}

package club.lab29;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

/** The same job, with both methods in one class. */
public class FeeDesk {

    private final JdbcTemplate jdbc;

    public FeeDesk(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    @Transactional
    public void charge(String member) {
        System.out.println("charge runs in: " + Transactions.current());
        jdbc.update("INSERT INTO payment (member) VALUES (?)", member);
        this.record(member);
        CardReader.charge(member);
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void record(String member) {
        System.out.println("record runs in: " + Transactions.current());
        jdbc.update("INSERT INTO audit (member) VALUES (?)", member);
    }
}

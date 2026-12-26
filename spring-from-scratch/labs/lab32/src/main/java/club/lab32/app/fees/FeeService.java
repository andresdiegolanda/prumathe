package club.lab32.app.fees;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** The work of the club. It needs a JdbcTemplate, a property and transactions, and does not say who sets them up. */
@Service
public class FeeService {

    private final JdbcTemplate jdbc;
    private final String club;

    public FeeService(JdbcTemplate jdbc, @Value("${club.name}") String club) {
        this.jdbc = jdbc;
        this.club = club;
    }

    public String report() {
        Integer unpaid = jdbc.queryForObject("select count(*) from fee where paid = false", Integer.class);
        return club + ", unpaid fees: " + unpaid;
    }

    @Transactional
    public void pay(int id) {
        jdbc.update("update fee set paid = true where id = ?", id);
    }
}

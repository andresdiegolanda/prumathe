package club.lab24;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.List;
import java.util.Map;
import javax.sql.DataSource;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

@SpringJUnitConfig(ClubConfig.class)
class JdbcTemplateTest {

    @Autowired
    DataSource dataSource;

    @Autowired
    ClubRepository club;

    /** The same query twice: with plain JDBC and with the template. */
    @Test
    @Order(1)
    void sameQuery() {
        List<String> plain = new PlainClubRepository(dataSource).memberNames();
        List<String> template = club.memberNames();

        System.out.println("plain JDBC:   " + plain);
        System.out.println("JdbcTemplate: " + template);

        assertEquals(List.of("Ana", "Bruno", "Carla"), plain);
        assertEquals(plain, template);
    }

    /** queryForObject: one row with one column becomes one value. */
    @Test
    @Order(2)
    void oneValue() {
        String name = club.memberName(1);
        int anaFees = club.countFees(1);
        int nobodyFees = club.countFees(99);

        System.out.println("name of member 1: " + name);
        System.out.println("fees of member 1: " + anaFees);
        System.out.println("fees of member 99: " + nobodyFees);

        assertEquals("Ana", name);
        assertEquals(2, anaFees);
        assertEquals(0, nobodyFees);
    }

    /** queryForObject expects exactly one row: with none, it throws an exception. */
    @Test
    void noRow() {
        assertThrows(DataAccessException.class, () -> club.memberName(99));
        System.out.println("name of member 99: an exception");
    }

    /** One row with several columns is a map; several rows, a list of maps. */
    @Test
    @Order(3)
    void rowAndList() {
        Map<String, Object> fee = club.fee(1);
        List<Map<String, Object>> fees = club.feesOf(1);
        List<Map<String, Object>> none = club.feesOf(3);

        System.out.println("fee 1: " + fee);
        System.out.println("its amount: " + fee.get("amount"));
        System.out.println("fees of Ana: " + fees);
        System.out.println("fees of Carla: " + none);

        assertEquals("{ID=1, AMOUNT=50, PAID=false}", fee.toString());
        assertEquals("LinkedCaseInsensitiveMap", fee.getClass().getSimpleName());
        assertEquals(50, fee.get("amount"));
        assertEquals("[{ID=1, AMOUNT=50}, {ID=2, AMOUNT=30}]", fees.toString());
        assertEquals(List.of(), none);
    }

    /** update writes, and returns how many rows it touched. It changes the data: this context is not reused. */
    @Test
    @Order(4)
    @DirtiesContext
    void write() {
        int inserted = club.addPayment(1, 1, 50);
        int updated = club.markAsPaid(1);
        Object paid = club.fee(1).get("paid");

        System.out.println("payments inserted: " + inserted);
        System.out.println("fees updated: " + updated);
        System.out.println("fee 1 is paid: " + paid);

        assertEquals(1, inserted);
        assertEquals(1, updated);
        assertEquals(true, paid);
    }

    /** An UPDATE that finds no row is not a failure: it returns 0. */
    @Test
    void updateNothing() {
        int updated = club.markAsPaid(99);

        System.out.println("fees updated: " + updated);

        assertEquals(0, updated);
    }

    /** The same strange name, as a parameter and glued to the SQL. */
    @Test
    @Order(5)
    void parameterIsAValue() {
        String name = "nobody' OR 'a' = 'a";
        int asParameter = club.countByName(name);
        int glued = club.countByNameGlued(name);

        System.out.println("as a parameter: " + asParameter);
        System.out.println("glued to the SQL: " + glued);

        assertEquals(0, asParameter);
        assertEquals(3, glued);
    }

    /** The template takes a connection for each operation, and gives it back at the end. */
    @Test
    @Order(6)
    void connections() {
        WatchedDataSource watched = new WatchedDataSource(dataSource);
        ClubRepository repository = new ClubRepository(new JdbcTemplate(watched));
        System.out.println("template created");
        assertEquals(0, watched.taken());

        System.out.println("name: " + repository.memberName(1));
        System.out.println("fees: " + repository.countFees(1));

        assertEquals(2, watched.taken());
        assertEquals(2, watched.returned());
    }

    /** The SQL is wrong, and the connection goes back all the same. */
    @Test
    @Order(7)
    void failedQuery() {
        WatchedDataSource watched = new WatchedDataSource(dataSource);
        JdbcTemplate template = new JdbcTemplate(watched);

        assertThrows(DataAccessException.class, () -> template.queryForList("SELECT nickname FROM member"));
        System.out.println("the query failed");
        System.out.println("taken: " + watched.taken() + ", returned: " + watched.returned());

        assertEquals(watched.taken(), watched.returned());
    }
}

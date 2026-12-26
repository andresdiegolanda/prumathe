package club.lab48;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.sql.Connection;
import java.sql.SQLException;
import java.util.List;
import javax.sql.DataSource;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.RepeatedTest;
import org.junit.jupiter.api.RepetitionInfo;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.test.context.transaction.TestTransaction;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

/** Only the data layer. Without showSql = false, it would also print each SQL statement. */
@DataJpaTest(showSql = false)
class DataSliceTest {

    @Autowired
    BookingRepository bookings;

    @Autowired
    TestEntityManager entityManager;

    /** The test writes with TestEntityManager, and asks with the repository. */
    @Test
    @Order(5)
    void findsByCourt() {
        entityManager.persistAndFlush(new Booking(2, 3)); // flush: the row is written now
        entityManager.clear(); // and the object is forgotten: it has to be read again

        List<Booking> found = bookings.findByCourt(3);

        System.out.println("Bookings of court 3: " + found.size());
        System.out.println("Who booked it: member " + found.get(0).getMemberId());

        assertEquals(1, found.size());
        assertEquals(2, found.get(0).getMemberId());
    }

    /** The database is not the one that application.properties names. */
    @Test
    @Order(6)
    void anotherDatabase(@Autowired DataSource dataSource, @Value("${spring.datasource.url}") String url)
            throws SQLException {
        try (Connection connection = dataSource.getConnection()) {
            String used = connection.getMetaData().getURL();

            System.out.println("The file says: " + url);
            System.out.println("Does the test use that one? " + used.equals(url));
            System.out.println("Is it an H2 in memory? " + used.startsWith("jdbc:h2:mem:"));

            assertEquals("jdbc:h2:mem:club", url);
            assertNotEquals(url, used);
            assertTrue(used.startsWith("jdbc:h2:mem:"));
        }
    }

    /** Two rounds, two tests in a row. Nothing written here asks for a transaction. */
    @RepeatedTest(2)
    @Order(7)
    void rolledBack(RepetitionInfo round) {
        int found = bookings.findByCourt(4).size();
        bookings.save(new Booking(1, 4));
        int then = bookings.findByCourt(4).size();

        System.out.println("round " + round.getCurrentRepetition() + ": found " + found + ", then " + then);

        assertTrue(TestTransaction.isActive());
        assertEquals(0, found);
        assertEquals(1, then);
    }

    /** The same on another court, and asking for no transaction around the test. */
    @RepeatedTest(2)
    @Order(7)
    @Transactional(propagation = Propagation.NOT_SUPPORTED)
    void leavesItThere(RepetitionInfo round) {
        int found = bookings.findByCourt(5).size();
        bookings.save(new Booking(1, 5));
        int then = bookings.findByCourt(5).size();

        System.out.println("round " + round.getCurrentRepetition() + ": found " + found + ", then " + then);

        assertFalse(TestTransaction.isActive());
        assertEquals(round.getCurrentRepetition() - 1, found);
        assertEquals(found + 1, then);
    }
}

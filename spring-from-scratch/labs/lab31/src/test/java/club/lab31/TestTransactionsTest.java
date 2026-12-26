package club.lab31;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.RepeatedTest;
import org.junit.jupiter.api.RepetitionInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.annotation.Commit;
import org.springframework.test.annotation.Rollback;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;
import org.springframework.test.context.transaction.TestTransaction;
import org.springframework.transaction.annotation.Transactional;

/**
 * Each experiment runs twice, as two tests in a row over the same context and the same database.
 * The second round shows what the first one left. Each experiment has its own member, so none of
 * them counts the payments of another.
 */
@SpringJUnitConfig(ClubConfig.class)
class TestTransactionsTest {

    @Autowired
    PaymentRepository payments;

    @Autowired
    FeeService fees;

    /** No transaction around the test: what it writes stays. */
    @RepeatedTest(2)
    @Order(1)
    void withoutTransaction(RepetitionInfo round) {
        int found = payments.countOf("Ana");
        payments.add("Ana", 500);
        int then = payments.countOf("Ana");

        System.out.println("round " + round.getCurrentRepetition() + ": found " + found + ", then " + then);

        assertFalse(TestTransaction.isActive());
        assertEquals(round.getCurrentRepetition() - 1, found);
        assertEquals(found + 1, then);
    }

    /** The same test inside a transaction, which is rolled back at the end. */
    @RepeatedTest(2)
    @Order(2)
    @Transactional
    void rolledBack(RepetitionInfo round) {
        int found = payments.countOf("Bruno");
        payments.add("Bruno", 500);
        int then = payments.countOf("Bruno");

        System.out.println("round " + round.getCurrentRepetition() + ": found " + found + ", then " + then);

        assertTrue(TestTransaction.isActive());
        assertEquals(0, found);
        assertEquals(1, then);
    }

    /** The service is transactional too: it joins the transaction of the test. */
    @RepeatedTest(2)
    @Order(3)
    @Transactional
    void serviceJoins(RepetitionInfo round) {
        int found = payments.countOf("Carla");
        fees.pay("Carla");
        int then = payments.countOf("Carla");

        System.out.println("round " + round.getCurrentRepetition() + ": found " + found + ", then " + then);

        assertEquals(0, found);
        assertEquals(1, then);
    }

    /** The service opens its own transaction: the rollback of the test does not reach it. */
    @RepeatedTest(2)
    @Order(4)
    @Transactional
    void ownTransaction(RepetitionInfo round) {
        int found = payments.countOf("Diego");
        fees.payApart("Diego");
        int then = payments.countOf("Diego");

        System.out.println("round " + round.getCurrentRepetition() + ": found " + found + ", then " + then);

        assertTrue(TestTransaction.isActive());
        assertEquals(round.getCurrentRepetition() - 1, found);
        assertEquals(found + 1, then);
    }

    /** The transaction of the test ends with a commit. */
    @RepeatedTest(2)
    @Order(5)
    @Transactional
    @Commit
    void committed(RepetitionInfo round) {
        int found = payments.countOf("Elena");
        payments.add("Elena", 500);
        int then = payments.countOf("Elena");

        System.out.println("round " + round.getCurrentRepetition() + ": found " + found + ", then " + then);

        assertTrue(TestTransaction.isActive());
        assertEquals(round.getCurrentRepetition() - 1, found);
        assertEquals(found + 1, then);
    }

    /** Asks for a rollback, but there is no transaction to roll back. */
    @RepeatedTest(2)
    @Order(6)
    @Rollback
    void rollbackAlone(RepetitionInfo round) {
        int found = payments.countOf("Franco");
        payments.add("Franco", 500);
        int then = payments.countOf("Franco");

        System.out.println("round " + round.getCurrentRepetition() + ": found " + found + ", then " + then);

        assertFalse(TestTransaction.isActive());
        assertEquals(round.getCurrentRepetition() - 1, found);
        assertEquals(found + 1, then);
    }

    /** Another way to ask for the commit. */
    @RepeatedTest(2)
    @Order(7)
    @Transactional
    @Rollback(false)
    void rollbackFalse(RepetitionInfo round) {
        int found = payments.countOf("Gina");
        payments.add("Gina", 500);
        int then = payments.countOf("Gina");

        System.out.println("round " + round.getCurrentRepetition() + ": found " + found + ", then " + then);

        assertTrue(TestTransaction.isActive());
        assertEquals(round.getCurrentRepetition() - 1, found);
        assertEquals(found + 1, then);
    }
}

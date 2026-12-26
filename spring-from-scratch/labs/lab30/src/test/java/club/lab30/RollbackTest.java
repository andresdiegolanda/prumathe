package club.lab30;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.function.Executable;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.interceptor.TransactionAspectSupport;
import org.springframework.transaction.interceptor.TransactionInterceptor;

class RollbackTest {

    private static final String KEPT = "fee paid, payments: 1";
    private static final String UNDONE = "fee pending, payments: 0";

    private AnnotationConfigApplicationContext context;
    private FeeService fees;
    private Ledger ledger;

    @BeforeEach
    void start() {
        context = new AnnotationConfigApplicationContext(TestConfig.class);
        fees = context.getBean(FeeService.class);
        ledger = context.getBean(Ledger.class);
    }

    @AfterEach
    void close() {
        context.close();
    }

    /** An unchecked exception leaves the method: the two writes are undone. */
    @Test
    @Order(1)
    void uncheckedUndoes() {
        fails(GatewayDownException.class, () -> fees.pay("Carla"));

        System.out.println("in the end: " + ledger.of("Carla"));
        assertEquals(UNDONE, ledger.of("Carla"));
    }

    /** A checked exception leaves the same method: the two writes stay. */
    @Test
    @Order(2)
    void checkedKeeps() {
        fails(PaymentRejectedException.class, () -> fees.pay("Bruno"));

        System.out.println("in the end: " + ledger.of("Bruno"));
        assertEquals(KEPT, ledger.of("Bruno"));
    }

    /** rollbackFor: this checked exception also undoes. */
    @Test
    @Order(3)
    void rollbackForChecked() {
        fails(PaymentRejectedException.class, () -> fees.payOrUndo("Bruno"));

        System.out.println("in the end: " + ledger.of("Bruno"));
        assertEquals(UNDONE, ledger.of("Bruno"));
    }

    /** noRollbackFor: this unchecked exception does not undo. */
    @Test
    @Order(4)
    void noRollbackForUnchecked() {
        fails(GatewayDownException.class, () -> fees.payAndCheckLater("Carla"));

        System.out.println("in the end: " + ledger.of("Carla"));
        assertEquals(KEPT, ledger.of("Carla"));
    }

    /** A rule reaches the subclasses, and of two rules the closest one wins. */
    @Test
    @Order(5)
    void closestRule() {
        assertThrows(ExpiredCardException.class, () -> fees.payOrUndo("Diego"));
        System.out.println("one rule: " + ledger.of("Diego"));
        assertEquals(UNDONE, ledger.of("Diego"));

        assertThrows(ExpiredCardException.class, () -> fees.payWithTwoRules("Diego"));
        System.out.println("two rules: " + ledger.of("Diego"));
        assertEquals(KEPT, ledger.of("Diego"));
    }

    /** The method catches its exception, even an unchecked one: nothing is undone. */
    @Test
    @Order(6)
    void caughtInside() {
        assertDoesNotThrow(() -> fees.payQuietly("Carla"));

        System.out.println("in the end: " + ledger.of("Carla"));
        assertEquals(KEPT, ledger.of("Carla"));
    }

    /** It also catches the exception, but asks for the rollback by hand. */
    @Test
    @Order(7)
    void markedByHand() {
        assertDoesNotThrow(() -> context.getBean(MarkedFeeService.class).payAndMark("Carla"));

        System.out.println("in the end: " + ledger.of("Carla"));
        assertEquals(UNDONE, ledger.of("Carla"));
    }

    /** Makes a call that has to fail, and shows which exception reaches the test, through the proxy. */
    private static void fails(Class<? extends Throwable> expected, Executable call) {
        Throwable failure = assertThrows(expected, call);
        System.out.println("the test receives: " + failure.getClass().getSimpleName());
        assertSame(expected, failure.getClass());
        assertTrue(Arrays.stream(failure.getStackTrace())
                .anyMatch(frame -> frame.getClassName().equals(TransactionInterceptor.class.getName())));
    }

    /** The club, and one more service. */
    @Configuration
    @Import(ClubConfig.class)
    static class TestConfig {

        @Bean
        MarkedFeeService markedFeeService(Ledger ledger, PaymentGateway gateway) {
            return new MarkedFeeService(ledger, gateway);
        }
    }

    /** The same as payQuietly, with one more line in its catch. */
    static class MarkedFeeService {

        private final Ledger ledger;
        private final PaymentGateway gateway;

        MarkedFeeService(Ledger ledger, PaymentGateway gateway) {
            this.ledger = ledger;
            this.gateway = gateway;
        }

        @Transactional
        public void payAndMark(String member) {
            try {
                ledger.record(member);
                System.out.println("before the charge: " + ledger.of(member));
                gateway.charge(member);
            } catch (PaymentRejectedException | GatewayDownException e) {
                System.out.println("caught inside: " + e.getClass().getSimpleName());
                TransactionAspectSupport.currentTransactionStatus().setRollbackOnly();
            }
        }
    }
}

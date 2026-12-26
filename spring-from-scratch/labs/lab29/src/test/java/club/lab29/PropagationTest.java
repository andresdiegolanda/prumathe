package club.lab29;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Consumer;
import java.util.function.Supplier;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.IllegalTransactionStateException;
import org.springframework.transaction.UnexpectedRollbackException;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

class PropagationTest {

    /** REQUIRED: record finds the transaction of charge and joins it. */
    @Test
    @Order(1)
    void joins() {
        List<String> printed = print(JoinedConfig.class, context ->
                context.getBean(FeeService.class).charge("Ana"));

        assertEquals(List.of(
                "charge runs in: FeeService.charge",
                "record runs in: FeeService.charge",
                "payments: 1, audit: 1"), printed);
    }

    /** One transaction, and the card is declined: the audit row goes away with the payment. */
    @Test
    @Order(2)
    void joinedCardFails() {
        List<String> printed = print(JoinedConfig.class, context ->
                fails(IllegalStateException.class, () -> context.getBean(FeeService.class).charge("Bruno")));

        assertEquals(List.of(
                "charge runs in: FeeService.charge",
                "record runs in: FeeService.charge",
                "the test receives: IllegalStateException",
                "payments: 0, audit: 0"), printed);
    }

    /** REQUIRES_NEW: record has its own transaction, and its commit came before the card. */
    @Test
    @Order(3)
    void separateCardFails() {
        List<String> printed = print(SeparateConfig.class, context ->
                fails(IllegalStateException.class, () -> context.getBean(FeeService.class).charge("Bruno")));

        assertEquals(List.of(
                "charge runs in: FeeService.charge",
                "record runs in: SeparateAuditLog.record",
                "the test receives: IllegalStateException",
                "payments: 0, audit: 1"), printed);
    }

    /** One transaction, and record fails. charge catches the exception, but there is no way back. */
    @Test
    @Order(4)
    void joinedLogFails() {
        List<String> printed = print(JoinedConfig.class, context ->
                fails(UnexpectedRollbackException.class,
                        () -> context.getBean(FeeService.class).chargeEvenIfLogFails("Maximiliano")));

        assertEquals(List.of(
                "charge runs in: FeeService.chargeEvenIfLogFails",
                "record runs in: FeeService.chargeEvenIfLogFails",
                "the log failed, the charge goes on",
                "the test receives: UnexpectedRollbackException",
                "payments: 0, audit: 0"), printed);
    }

    /** Two transactions, and record fails: only its own one is rolled back. */
    @Test
    @Order(5)
    void separateLogFails() {
        List<String> printed = print(SeparateConfig.class, context ->
                context.getBean(FeeService.class).chargeEvenIfLogFails("Maximiliano"));

        assertEquals(List.of(
                "charge runs in: FeeService.chargeEvenIfLogFails",
                "record runs in: SeparateAuditLog.record",
                "the log failed, the charge goes on",
                "payments: 1, audit: 0"), printed);
    }

    /** record asks for its own transaction, but charge calls it on "this". */
    @Test
    @Order(6)
    void selfCall() {
        List<String> printed = print(SeparateConfig.class, context ->
                fails(IllegalStateException.class, () -> context.getBean(FeeDesk.class).charge("Bruno")));

        assertEquals(List.of(
                "charge runs in: FeeDesk.charge",
                "record runs in: FeeDesk.charge",
                "the test receives: IllegalStateException",
                "payments: 0, audit: 0"), printed);
    }

    /** What each propagation does when there is no transaction, and when there is one. */
    @Test
    @Order(7)
    void sevenWays() {
        try (var context = new AnnotationConfigApplicationContext(SevenWaysConfig.class)) {
            SevenWays ways = context.getBean(SevenWays.class);
            Outer outer = context.getBean(Outer.class);
            Map<String, Supplier<String>> all = new LinkedHashMap<>();
            all.put("REQUIRED", ways::required);
            all.put("REQUIRES_NEW", ways::requiresNew);
            all.put("SUPPORTS", ways::supports);
            all.put("MANDATORY", ways::mandatory);
            all.put("NOT_SUPPORTED", ways::notSupported);
            all.put("NEVER", ways::never);
            all.put("NESTED", ways::nested);

            StringBuilder table = new StringBuilder(row("propagation", "without one", "with one"));
            all.forEach((name, way) ->
                    table.append(row(name, result(way), outer.inTransaction(() -> result(way)))));
            System.out.print(table);

            assertEquals(row("propagation", "without one", "with one")
                    + row("REQUIRED", "opens one", "joins")
                    + row("REQUIRES_NEW", "opens one", "opens one")
                    + row("SUPPORTS", "none", "joins")
                    + row("MANDATORY", "exception", "joins")
                    + row("NOT_SUPPORTED", "none", "none")
                    + row("NEVER", "none", "exception")
                    + row("NESTED", "opens one", "savepoint"), table.toString());
        }
    }

    /** Two transactions, record fails and nobody catches it: the exception also goes through charge. */
    @Test
    @Order(8)
    void separateNotCaught() {
        List<String> printed = print(SeparateConfig.class, context ->
                fails(DataIntegrityViolationException.class,
                        () -> context.getBean(FeeService.class).charge("Maximiliano")));

        assertEquals(List.of(
                "charge runs in: FeeService.charge",
                "record runs in: SeparateAuditLog.record",
                "the test receives: DataIntegrityViolationException",
                "payments: 0, audit: 0"), printed);
    }

    /** As selfCall, but charge has no annotation: nobody opens anything, and nothing is rolled back. */
    @Test
    @Order(9)
    void selfCallAlone() {
        List<String> printed = print(BareDeskConfig.class, context ->
                fails(IllegalStateException.class, () -> context.getBean(BareFeeDesk.class).charge("Bruno")));

        assertEquals(List.of(
                "charge runs in: no transaction",
                "record runs in: no transaction",
                "the test receives: IllegalStateException",
                "payments: 1, audit: 1"), printed);
    }

    @Configuration
    @Import(JoinedConfig.class)
    static class SevenWaysConfig {

        @Bean
        Outer outer() {
            return new Outer();
        }
    }

    @Configuration
    @Import(SeparateConfig.class)
    static class BareDeskConfig {

        @Bean
        BareFeeDesk bareFeeDesk(JdbcTemplate jdbc) {
            return new BareFeeDesk(jdbc);
        }
    }

    /** Another bean, which opens a transaction and makes the call from inside it. */
    static class Outer {

        @Transactional
        public String inTransaction(Supplier<String> call) {
            return call.get();
        }
    }

    /** FeeDesk, with no annotation on charge. */
    static class BareFeeDesk {

        private final JdbcTemplate jdbc;

        BareFeeDesk(JdbcTemplate jdbc) {
            this.jdbc = jdbc;
        }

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

    private static String result(Supplier<String> way) {
        try {
            return way.get();
        } catch (IllegalTransactionStateException e) {
            return "exception";
        }
    }

    private static String row(String name, String without, String with) {
        return String.format("%-14s %-12s %s%n", name, without, with);
    }

    private static void fails(Class<? extends Exception> expected, Runnable call) {
        Exception received = assertThrows(expected, call::run);
        System.out.println("the test receives: " + received.getClass().getSimpleName());
    }

    /** Starts the club, makes the call, counts the rows that are left, and returns what was printed. */
    private static List<String> print(Class<?> config, Consumer<ApplicationContext> call) {
        PrintStream terminal = System.out;
        ByteArrayOutputStream copy = new ByteArrayOutputStream();
        System.setOut(new PrintStream(copy, true));
        try (var context = new AnnotationConfigApplicationContext(config)) {
            call.accept(context);
            JdbcTemplate jdbc = context.getBean(JdbcTemplate.class);
            System.out.println("payments: " + jdbc.queryForObject("SELECT COUNT(*) FROM payment", Integer.class)
                    + ", audit: " + jdbc.queryForObject("SELECT COUNT(*) FROM audit", Integer.class));
        } finally {
            System.setOut(terminal);
            System.out.print(copy);
        }
        return copy.toString().lines().toList();
    }
}

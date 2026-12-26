package club.lab20;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

class AdviceTypesTest {

    /** The method returns: four of the five types run, and @Around runs on both sides. */
    @Test
    @Order(1)
    void normalReturn() {
        assertEquals(List.of(
                "@Around: in",
                "@Before: pay [Ana, 30]",
                "pay runs",
                "@AfterReturning: receipt for Ana",
                "@After",
                "@Around: out",
                "the test received: receipt for Ana"), pay(FiveAdvice.class, 30));
    }

    /** The same aspect, and the method throws. */
    @Test
    @Order(2)
    void withException() {
        assertEquals(List.of(
                "@Around: in",
                "@Before: pay [Ana, 0]",
                "pay runs",
                "@AfterThrowing: IllegalArgumentException",
                "@After",
                "the test received: IllegalArgumentException"), pay(FiveAdvice.class, 0));
    }

    /** Only the advice that asks for this type of exception runs, and the exception goes on. */
    @Test
    @Order(3)
    void byExceptionType() {
        assertEquals(List.of(
                "pay runs",
                "wrongAmount saw it: amount: 0",
                "the test received: IllegalArgumentException"), pay(FailureLog.class, 0));
    }

    /** Without proceed() nothing behind @Around runs, not even @After. */
    @Test
    @Order(4)
    void withoutProceed() {
        assertEquals(List.of(
                "@Around: in",
                "the test received: closed today"), pay(ClosedDesk.class, 30));
    }

    /** @Around catches the exception and returns something in its place. */
    @Test
    @Order(5)
    void aroundCatches() {
        assertEquals(List.of(
                "pay runs",
                "@AfterThrowing",
                "the test received: not paid"), pay(NotPaid.class, 0));
    }

    /** @AfterReturning reads the receipt; @Around changes it. */
    @Test
    @Order(6)
    void aroundChanges() {
        assertEquals(List.of(
                "pay runs",
                "@AfterReturning: receipt for Ana",
                "the test received: receipt for Ana, thanks"), pay(ThankYou.class, 30));
    }

    /** An @Around that returns nothing: the fee was paid, and the receipt got lost. */
    @Test
    @Order(7)
    void lostResult() {
        assertEquals(List.of(
                "pay runs",
                "@Around has: receipt for Ana",
                "the test received: null"), pay(LostReceipt.class, 30));
    }

    /** Starts a context with one aspect, Ana pays, and it returns everything that was printed. */
    private static List<String> pay(Class<?> aspect, int amount) {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class, aspect)) {
            FeeService fees = context.getBean(FeeService.class);
            return print(() -> {
                Object received;
                try {
                    received = fees.pay("Ana", amount);
                } catch (IllegalArgumentException failure) {
                    received = failure.getClass().getSimpleName();
                }
                System.out.println("the test received: " + received);
            });
        }
    }

    /** Runs an action, shows what it prints, and returns those lines so that they can be checked. */
    private static List<String> print(Runnable action) {
        PrintStream terminal = System.out;
        ByteArrayOutputStream copy = new ByteArrayOutputStream();
        System.setOut(new PrintStream(copy, true));
        try {
            action.run();
        } finally {
            System.setOut(terminal);
        }
        System.out.print(copy);
        return copy.toString().lines().toList();
    }
}

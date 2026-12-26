package club.lab22;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class FeeReportUnitTest {

    /** A unit test: one class, with what it needs created here. There is no context. */
    @Test
    void withoutSpring() {
        FeeBook book = new FeeBook(new Fee("Ana", 30), new Fee("Bruno", 20));
        FeeReport report = new FeeReport(book);

        System.out.println("Owed: " + report.owed());

        assertEquals(50, report.owed());
    }
}

package club.lab45.elsewhere;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;

class SearchTest {

    /** Runs MovedBookings and shows its error: the class fails before its test begins. */
    @Test
    @Order(4)
    void movedTest() {
        var result = JUnitRun.of(MovedBookings.class);
        System.out.println("Tests started: " + result.getTestsStartedCount());
        assertEquals(0, result.getTestsStartedCount());

        Throwable failure = result.getFailures().get(0).getException();
        System.out.println(failure.getClass().getSimpleName() + ": " + failure.getMessage());

        assertEquals(IllegalStateException.class, failure.getClass());
        assertTrue(failure.getMessage().startsWith("Unable to find a @SpringBootConfiguration"));
    }
}

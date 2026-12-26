package club.lab21;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.api.extension.ParameterResolutionException;

@ExtendWith(ClubExtension.class)
class WithExtensionTest {

    @BeforeEach
    void lightsOn() {
        Diary.write("@BeforeEach: lights on");
    }

    /** The test asks for a treasury in its parameter, and the extension gives it. */
    @Test
    @Order(7)
    void treasuryArrives(Treasury treasury) {
        Diary.write("test: the total is " + treasury.total());

        assertEquals(30, treasury.total());
    }

    /** JUnit alone does not know how to get a treasury: the test does not even start. */
    @Test
    @Order(7)
    void withoutExtension() {
        var result = JUnitRun.of(NobodyGives.class);
        Throwable failure = result.getFailures().get(0).getException();

        System.out.println(failure.getClass().getSimpleName());

        assertEquals(1, result.getTestsFailedCount());
        assertEquals(ParameterResolutionException.class, failure.getClass());
        assertTrue(failure.getMessage().startsWith("No ParameterResolver registered for parameter"));
    }

    @AfterEach
    void lightsOff() {
        Diary.write("@AfterEach: lights off");
    }

    /** The same test in a class without ExtendWith. The full name keeps it out of the experiments. */
    static class NobodyGives {

        @org.junit.jupiter.api.Test
        void treasuryArrives(Treasury treasury) {
            Diary.write("test: the total is " + treasury.total());
        }
    }
}

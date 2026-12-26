package club.lab21;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInfo;
import org.opentest4j.AssertionFailedError;

/** What JUnit does with a class that has several tests, and how each test ends. */
class VerdictsTest {

    private final Treasury treasury = new Treasury();

    @BeforeEach
    void startAgain() {
        Diary.clear();
    }

    /** The whole class: what is of the class happens once, and what is of each test, twice. */
    @Test
    @Order(2)
    void wholeClass() {
        var result = JUnitRun.of(TreasuryTest.class);

        System.out.println("Passed: " + result.getTestsSucceededCount() + ", failed: " + result.getTestsFailedCount());

        assertEquals(2, result.getTestsSucceededCount());
        assertEquals(0, result.getTestsFailedCount());
        assertEquals("@BeforeAll: open the club", Diary.lines().get(0));
        assertEquals(1, times("@BeforeAll: open the club"));
        assertEquals(2, times("constructor: a new TreasuryTest"));
        assertEquals(2, times("@BeforeEach: Ana pays 30"));
        assertEquals(2, times("@AfterEach: lock the till"));
        assertEquals(1, times("@AfterAll: close the club"));
    }

    /** The same two tests with one treasury for both: the second one finds the money of the first. */
    @Test
    @Order(2)
    void sharedTreasury() {
        var result = JUnitRun.of(StaticTreasury.class);

        System.out.println("Passed: " + result.getTestsSucceededCount() + ", failed: " + result.getTestsFailedCount());

        assertEquals(1, result.getTestsSucceededCount());
        assertEquals(1, result.getTestsFailedCount());
    }

    /** An assertion that fails ends its test there, and the method that cleans still runs. */
    @Test
    @Order(3)
    void wrongTotal() {
        var result = JUnitRun.of(WrongTotal.class);
        Throwable failure = result.getFailures().get(0).getException();

        System.out.println(failure.getClass().getSimpleName() + ": " + failure.getMessage());

        assertEquals(1, result.getTestsFailedCount());
        assertEquals(AssertionFailedError.class, failure.getClass());
        assertEquals("expected: <60> but was: <50>", failure.getMessage());
        assertEquals(1, times("test: before the assertion"));
        assertEquals(0, times("test: after the assertion"));
        assertEquals(1, times("@AfterEach: lock the till"));
    }

    /** The exception is the expected result: the test catches it, looks at it and passes. */
    @Test
    @Order(4)
    void zeroFee() {
        var failure = assertThrows(IllegalArgumentException.class,
                () -> treasury.collect(new Fee("Carla", 0)));

        System.out.println("It threw: " + failure.getMessage());

        assertEquals("Not a valid amount: 0", failure.getMessage());
        assertEquals(0, treasury.total());
    }

    /** With a good fee nothing is thrown, and then it is assertThrows that fails. */
    @Test
    @Order(4)
    void nothingThrown() {
        var failure = assertThrows(AssertionFailedError.class,
                () -> assertThrows(IllegalArgumentException.class,
                        () -> treasury.collect(new Fee("Carla", 25))));

        System.out.println(failure.getMessage());

        assertEquals("Expected java.lang.IllegalArgumentException to be thrown, but nothing was thrown.",
                failure.getMessage());
    }

    /** It would fail, but JUnit does not run it. */
    @Test
    @Order(5)
    @Disabled("The covered court has no roof yet")
    void coveredCourt() {
        System.out.println("Is there a roof?");

        assertEquals("roof", "sky");
    }

    /** The name for whoever reads the results. The method keeps its own. */
    @Test
    @Order(6)
    @DisplayName("The first fee opens the till")
    void readableName(TestInfo test) {
        System.out.println("It is shown as: " + test.getDisplayName());
        System.out.println("Its method is: " + test.getTestMethod().get().getName());

        assertEquals("The first fee opens the till", test.getDisplayName());
        assertEquals("readableName", test.getTestMethod().get().getName());
    }

    /** Without DisplayName, it is shown with the name of the method and its parameters. */
    @Test
    @Order(6)
    void defaultName(TestInfo test) {
        System.out.println("It is shown as: " + test.getDisplayName());

        assertEquals("defaultName(TestInfo)", test.getDisplayName());
    }

    private static long times(String line) {
        return Diary.lines().stream().filter(line::equals).count();
    }

    // In these classes a test fails on purpose, and only JUnitRun starts them. That is why the annotation
    // has its full name: the launcher of the course does not count them as experiments.

    /** TreasuryTest with one word more: static. */
    static class StaticTreasury {

        private static Treasury treasury = new Treasury();

        @BeforeEach
        void anaPays() {
            treasury.collect(new Fee("Ana", 30));
        }

        @org.junit.jupiter.api.Test
        void brunoPays() {
            treasury.collect(new Fee("Bruno", 20));
            Diary.write("brunoPays: the total is " + treasury.total());
            assertEquals(50, treasury.total());
        }

        @org.junit.jupiter.api.Test
        void onlyAna() {
            Diary.write("onlyAna: the total is " + treasury.total());
            assertEquals(30, treasury.total());
        }
    }

    /** It expects 60, and there is 50. */
    static class WrongTotal {

        private final Treasury treasury = new Treasury();

        @BeforeEach
        void anaPays() {
            treasury.collect(new Fee("Ana", 30));
            Diary.write("@BeforeEach: Ana pays 30");
        }

        @org.junit.jupiter.api.Test
        void brunoPays() {
            treasury.collect(new Fee("Bruno", 20));
            Diary.write("test: before the assertion");
            assertEquals(60, treasury.total());
            Diary.write("test: after the assertion");
        }

        @AfterEach
        void lockTill() {
            Diary.write("@AfterEach: lock the till");
        }
    }
}

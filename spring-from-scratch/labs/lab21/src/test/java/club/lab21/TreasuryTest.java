package club.lab21;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;

/** Two tests and the four methods around them. Each one says when JUnit calls it. */
class TreasuryTest {

    private Treasury treasury = new Treasury();

    TreasuryTest() {
        Diary.write("constructor: a new TreasuryTest");
    }

    @BeforeAll
    static void openClub() {
        Diary.write("@BeforeAll: open the club");
    }

    @BeforeEach
    void anaPays() {
        treasury.collect(new Fee("Ana", 30));
        Diary.write("@BeforeEach: Ana pays 30");
    }

    /** The first test: with the fee of Bruno, the total is 50. */
    @Test
    @Order(1)
    void brunoPays() {
        treasury.collect(new Fee("Bruno", 20));

        Diary.write("brunoPays: the total is " + treasury.total());

        assertEquals(50, treasury.total());
    }

    /** The second test: nobody else pays, and the total is 30. */
    @Test
    @Order(1)
    void onlyAna() {
        Diary.write("onlyAna: the total is " + treasury.total());

        assertEquals(30, treasury.total());
    }

    @AfterEach
    void lockTill() {
        Diary.write("@AfterEach: lock the till");
    }

    @AfterAll
    static void closeClub() {
        Diary.write("@AfterAll: close the club");
    }
}

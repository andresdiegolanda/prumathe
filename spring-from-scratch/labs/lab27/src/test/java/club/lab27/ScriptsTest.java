package club.lab27;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.RepeatedTest;
import org.junit.jupiter.api.RepetitionInfo;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.test.context.jdbc.SqlMergeMode;
import org.springframework.test.context.jdbc.SqlMergeMode.MergeMode;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

/** The scripts of the class: they run before each test that does not bring its own. */
@SpringJUnitConfig({ClubConfig.class, TestDatabaseConfig.class})
@Sql({"/clean.sql", "/two-fees.sql"})
class ScriptsTest {

    @Autowired
    FeeRepository fees;

    /** The same test, twice, and it always leaves a row behind. */
    @RepeatedTest(2)
    @Order(3)
    void classScript(RepetitionInfo run) {
        List<String> found = fees.members();
        System.out.println("Run " + run.getCurrentRepetition() + " starts with " + found);

        fees.add("Zoe", 900);

        assertEquals(List.of("Ana", "Bruno"), found);
    }

    /** The scripts of the method take the place of the ones of the class. */
    @Test
    @Order(4)
    @Sql({"/clean.sql", "/one-fee.sql"})
    void methodScript() {
        System.out.println("It starts with " + fees.members());

        assertEquals(List.of("Carla"), fees.members());
    }

    /** With MERGE they are added: first the ones of the class, then the one of the method. */
    @Test
    @Sql("/one-fee.sql")
    @SqlMergeMode(MergeMode.MERGE)
    void mergedScripts() {
        System.out.println("It starts with " + fees.members());

        assertEquals(List.of("Ana", "Bruno", "Carla"), fees.members());
    }

    /** Scripts run in the order in which they are written: here the last one deletes the rows. */
    @Test
    @Sql({"/two-fees.sql", "/clean.sql"})
    void cleanLast() {
        System.out.println("It starts with " + fees.members());

        assertEquals(List.of(), fees.members());
    }
}

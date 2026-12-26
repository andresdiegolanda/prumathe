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
@Sql({"/clean.sql", "/two-members.sql"})
class ScriptsTest {

    @Autowired
    MemberRepository members;

    /** The same test, twice, and it always leaves a row behind. */
    @RepeatedTest(2)
    @Order(3)
    void classScript(RepetitionInfo run) {
        List<String> found = members.names();
        System.out.println("Run " + run.getCurrentRepetition() + " starts with " + found);

        members.add(10 + run.getCurrentRepetition(), "Zoe");

        assertEquals(List.of("Ana", "Bruno"), found);
    }

    /** The scripts of the method replace those of the class. */
    @Test
    @Order(4)
    @Sql({"/clean.sql", "/one-member.sql"})
    void methodScript() {
        System.out.println("It starts with " + members.names());

        assertEquals(List.of("Carla"), members.names());
    }

    /** With MERGE they are added: the class goes first, and then the method. */
    @Test
    @Sql("/one-member.sql")
    @SqlMergeMode(MergeMode.MERGE)
    void mergedScripts() {
        System.out.println("It starts with " + members.names());

        assertEquals(List.of("Ana", "Bruno", "Carla"), members.names());
    }

    /** Scripts run in the order in which they are written: here the last one deletes the rows. */
    @Test
    @Sql({"/two-members.sql", "/clean.sql"})
    void cleanLast() {
        System.out.println("It starts with " + members.names());

        assertEquals(List.of(), members.names());
    }
}

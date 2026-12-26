package club.lab27;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.RepeatedTest;
import org.junit.jupiter.api.RepetitionInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.test.context.jdbc.Sql.ExecutionPhase;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

/** One script before the test and another one after it. The class starts with an empty table. */
@SpringJUnitConfig({ClubConfig.class, TestDatabaseConfig.class})
@DirtiesContext(classMode = DirtiesContext.ClassMode.BEFORE_CLASS)
class TwoPhasesTest {

    @Autowired
    MemberRepository members;

    /** Nothing is deleted before: if the second run starts clean, the first one was cleaned after. */
    @RepeatedTest(2)
    @Order(5)
    @Sql("/two-members.sql")
    @Sql(scripts = "/clean.sql", executionPhase = ExecutionPhase.AFTER_TEST_METHOD)
    void cleanAfter(RepetitionInfo run) {
        List<String> found = members.names();
        System.out.println("Run " + run.getCurrentRepetition() + " starts with " + found);

        members.add(10 + run.getCurrentRepetition(), "Zoe");

        assertEquals(List.of("Ana", "Bruno"), found);
    }
}

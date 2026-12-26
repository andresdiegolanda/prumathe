package club.lab27;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.RepeatedTest;
import org.junit.jupiter.api.RepetitionInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

/** No test script. The class asks for a context of its own, so it starts with an empty table. */
@SpringJUnitConfig({ClubConfig.class, TestDatabaseConfig.class})
@DirtiesContext(classMode = DirtiesContext.ClassMode.BEFORE_CLASS)
class LeftoverRowsTest {

    @Autowired
    MemberRepository members;

    /** The same test, twice. The second time it finds what the first one left. Each Zoe has her own number. */
    @RepeatedTest(2)
    @Order(2)
    void noScript(RepetitionInfo run) {
        int number = run.getCurrentRepetition();
        List<String> found = members.names();
        System.out.println("Run " + number + " starts with " + found);

        members.add(10 + number, "Zoe");

        assertEquals(number == 1 ? List.of() : List.of("Zoe"), found);
    }
}

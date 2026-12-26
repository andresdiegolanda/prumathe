package club.lab22;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.RepeatedTest;
import org.junit.jupiter.api.RepetitionInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

@SpringJUnitConfig
class LeftoversTest {

    @Autowired
    FeeBook book;

    /** The same test runs twice. The second time it finds what the first one left. */
    @RepeatedTest(2)
    void leftovers(RepetitionInfo time) {
        System.out.println("Fees at the start: " + book.size());

        assertEquals(time.getCurrentRepetition() == 1 ? 2 : 3, book.size());
        book.add(new Fee("Zoe", 10));
    }

    /** Its own configuration, so that what it leaves behind stays in a context that no other class uses. */
    @Configuration
    @Import(ClubConfig.class)
    static class OwnConfig {
    }
}

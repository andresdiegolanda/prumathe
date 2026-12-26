package club.lab22;

import static org.junit.jupiter.api.Assertions.assertNull;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.ContextConfiguration;

@ContextConfiguration(classes = ClubConfig.class)
class FeeReportNoExtensionTest {

    @Autowired
    FeeReport report;

    /** The configuration is there, but nobody told JUnit about Spring: no context, and an empty field. */
    @Test
    void withoutExtension() {
        System.out.println("Is the field null? " + (report == null));

        assertNull(report);
    }
}

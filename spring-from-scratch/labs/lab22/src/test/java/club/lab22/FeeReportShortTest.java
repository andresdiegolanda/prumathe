package club.lab22;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

@SpringJUnitConfig(ClubConfig.class)
class FeeReportShortTest {

    @Autowired
    FeeReport report;

    /** The same request in one line: the extension and the configuration together. */
    @Test
    void shortForm() {
        System.out.println("Owed: " + report.owed());

        assertEquals(50, report.owed());
    }
}

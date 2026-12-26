package club.lab22;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationContext;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.junit.jupiter.SpringExtension;

@ExtendWith(SpringExtension.class)
@ContextConfiguration(classes = ClubConfig.class)
class FeeReportLongTest {

    @Autowired
    FeeReport report;

    @Autowired
    ApplicationContext context;

    /** An integration test: Spring starts the context and fills in the fields before this method. */
    @Test
    void longForm() {
        System.out.println("Owed: " + report.owed());
        System.out.println("Is the field the bean? " + (report == context.getBean(FeeReport.class)));

        assertEquals(50, report.owed());
        assertSame(context.getBean(FeeReport.class), report);
    }
}

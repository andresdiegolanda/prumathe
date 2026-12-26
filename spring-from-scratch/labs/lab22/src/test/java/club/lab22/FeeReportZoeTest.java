package club.lab22;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

@SpringJUnitConfig(ZoeConfig.class)
class FeeReportZoeTest {

    @Autowired
    FeeReport report;

    /** Another recipe, so another context. */
    @Test
    void otherRecipe() {
        System.out.println("Owed: " + report.owed());

        assertEquals(10, report.owed());
    }
}

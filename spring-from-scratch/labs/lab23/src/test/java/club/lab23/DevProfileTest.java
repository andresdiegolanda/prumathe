package club.lab23;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationContext;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

@SpringJUnitConfig(ClubConfig.class)
@ActiveProfiles("dev")
class DevProfileTest {

    @Autowired
    FeeService fees;

    @Autowired
    ApplicationContext context;

    /** The context of this class starts with dev: the gateway of prod does not enter. */
    @Test
    @Order(1)
    void devProfile() {
        System.out.println(fees.charge("Ana"));
        System.out.println("Is there a cardGateway? " + context.containsBean("cardGateway"));

        assertEquals("practice: Ana pays 20 EUR", fees.charge("Ana"));
        assertEquals(PracticeGateway.class, fees.gateway().getClass());
        assertFalse(context.containsBean("cardGateway"));
    }
}

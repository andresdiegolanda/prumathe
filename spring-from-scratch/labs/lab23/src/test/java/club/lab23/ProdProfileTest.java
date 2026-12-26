package club.lab23;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationContext;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

@SpringJUnitConfig(ClubConfig.class)
@ActiveProfiles("prod")
class ProdProfileTest {

    @Autowired
    FeeService fees;

    @Autowired
    ApplicationContext context;

    /** The same test with another profile: the same configuration gives the other gateway. */
    @Test
    @Order(2)
    void prodProfile() {
        System.out.println(fees.charge("Ana"));
        System.out.println("Is there a cardGateway? " + context.containsBean("cardGateway"));

        assertEquals("card: Ana pays 20 EUR", fees.charge("Ana"));
        assertTrue(context.containsBean("cardGateway"));
    }
}

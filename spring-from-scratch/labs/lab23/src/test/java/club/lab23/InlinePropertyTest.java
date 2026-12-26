package club.lab23;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

@SpringJUnitConfig(ClubConfig.class)
@ActiveProfiles("dev")
@TestPropertySource(properties = "fee.amount=1")
class InlinePropertyTest {

    @Autowired
    FeeService fees;

    @Autowired
    ConfigurableEnvironment environment;

    /** One property, written in the annotation: it goes on top of the pile. */
    @Test
    @Order(4)
    void inlineProperty() {
        List<String> pile = Pile.of(environment, "fee.amount");

        pile.forEach(System.out::println);
        System.out.println(fees.charge("Ana"));

        assertEquals(List.of(
                "Inlined Test Properties: 1",
                "systemProperties: null",
                "systemEnvironment: null",
                "class path resource [club.properties]: 20"), pile);
        assertEquals("practice: Ana pays 1 EUR", fees.charge("Ana"));
    }
}

package club.lab23;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

@SpringJUnitConfig(ClubConfig.class)
@ActiveProfiles("dev")
@TestPropertySource(
        locations = "/test.properties",
        properties = "fee.amount=1")
class FileAndInlineTest {

    @Autowired
    FeeService fees;

    @Autowired
    ConfigurableEnvironment environment;

    /** Before the context starts: the same as running the tests with -Dfee.amount=25. */
    @BeforeAll
    static void setSystemProperty() {
        System.setProperty("fee.amount", "25");
    }

    @AfterAll
    static void removeSystemProperty() {
        System.clearProperty("fee.amount");
    }

    /** Both at once: the amount comes from the annotation, and the currency from the file of the test. */
    @Test
    @Order(6)
    void fileAndInline() {
        List<String> amounts = Pile.of(environment, "fee.amount");
        List<String> currencies = Pile.of(environment, "fee.currency");

        amounts.forEach(System.out::println);
        System.out.println("And the first two, for fee.currency:");
        currencies.subList(0, 2).forEach(System.out::println);
        System.out.println(fees.charge("Ana"));

        assertEquals(List.of(
                "Inlined Test Properties: 1",
                "class path resource [test.properties]: 5",
                "systemProperties: 25",
                "systemEnvironment: null",
                "class path resource [club.properties]: 20"), amounts);
        assertEquals(List.of(
                "Inlined Test Properties: null",
                "class path resource [test.properties]: UYU"), currencies.subList(0, 2));
        assertEquals("practice: Ana pays 1 UYU", fees.charge("Ana"));
    }
}

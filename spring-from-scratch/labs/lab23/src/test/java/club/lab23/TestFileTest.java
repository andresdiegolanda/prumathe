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
@TestPropertySource(locations = "/test.properties")
class TestFileTest {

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

    /** A file of the test: it goes above the system properties, not next to the file of the application. */
    @Test
    @Order(5)
    void testFile() {
        List<String> pile = Pile.of(environment, "fee.amount");

        pile.forEach(System.out::println);
        System.out.println(fees.charge("Ana"));

        assertEquals(List.of(
                "class path resource [test.properties]: 5",
                "systemProperties: 25",
                "systemEnvironment: null",
                "class path resource [club.properties]: 20"), pile);
        assertEquals("practice: Ana pays 5 UYU", fees.charge("Ana"));
    }
}

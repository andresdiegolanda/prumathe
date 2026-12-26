package club.lab46;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.ApplicationContext;

/** No webEnvironment: it is MOCK. */
@SpringBootTest
class DefaultEnvironmentTest {

    @Autowired
    ApplicationContext context;

    /** The web beans are there, and nobody listens on any port. */
    @Test
    @Order(1)
    void defaultEnvironment() {
        WebParts parts = WebParts.of(context);
        parts.print();

        assertEquals(new WebParts(true, true, false, false), parts);
    }
}

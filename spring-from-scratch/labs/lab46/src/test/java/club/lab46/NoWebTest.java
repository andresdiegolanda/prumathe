package club.lab46;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.context.ApplicationContext;

/** The application as if it were not a web one. */
@SpringBootTest(webEnvironment = WebEnvironment.NONE)
class NoWebTest {

    @Autowired
    ApplicationContext context;

    /** The bean of the club is there; what makes it answer requests is not. */
    @Test
    @Order(7)
    void withoutWeb() {
        WebParts parts = WebParts.of(context);
        parts.print();

        assertEquals(new WebParts(false, true, false, false), parts);
    }
}

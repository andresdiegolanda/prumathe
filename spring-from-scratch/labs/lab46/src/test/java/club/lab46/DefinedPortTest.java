package club.lab46;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.web.server.PortInUseException;
import org.springframework.context.ApplicationContext;
import org.springframework.context.ApplicationContextException;
import org.springframework.test.annotation.DirtiesContext;

/** A real server, on the port of application.properties. At the end, @DirtiesContext frees it. */
@SpringBootTest(webEnvironment = WebEnvironment.DEFINED_PORT)
@DirtiesContext
class DefinedPortTest {

    @Autowired
    ApplicationContext context;

    /** The port is known beforehand: it is the one in the file. */
    @Test
    @Order(5)
    void definedPort() {
        WebParts parts = WebParts.of(context);
        parts.print();
        System.out.println("On 18110, the port in the file? " + WebParts.isListening(18110));

        assertEquals(new WebParts(true, true, true, true), parts);
        assertTrue(WebParts.isListening(18110));
    }

    /** While this context lives, nobody else can open its port. */
    @Test
    @Order(6)
    void portTaken() {
        var error = assertThrows(ApplicationContextException.class,
                () -> SpringApplication.run(ClubApplication.class));

        System.out.println("A second application: " + error.getCause().getMessage());

        assertTrue(error.getCause() instanceof PortInUseException);
        assertEquals("Port 18110 is already in use", error.getCause().getMessage());
    }
}

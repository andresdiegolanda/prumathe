package club.lab46;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.context.ApplicationContext;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

/** A real server, on any port that is free. */
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT)
class RandomPortTest {

    @LocalServerPort
    int port;

    @Autowired
    TestRestTemplate client;

    @Autowired
    ApplicationContext context;

    /** A server listens, and not on the port of the file. */
    @Test
    @Order(2)
    void randomPort() {
        WebParts parts = WebParts.of(context);
        parts.print();
        System.out.println("On the port of @LocalServerPort? " + WebParts.isListening(port));
        System.out.println("On 18110, the port in the file? " + WebParts.isListening(18110));

        assertEquals(new WebParts(true, true, true, true), parts);
        assertTrue(WebParts.isListening(port));
        assertFalse(WebParts.isListening(18110));
    }

    /** The test client already knows the port: a path is enough. */
    @Test
    @Order(3)
    void overHttp() {
        ResponseEntity<Booking> response = client.getForEntity("/bookings/1", Booking.class);

        System.out.println("Status: " + response.getStatusCodeValue());
        System.out.println("Body: " + response.getBody());

        assertEquals(200, response.getStatusCodeValue());
        assertEquals(new Booking(1, 1, 2), response.getBody());
    }

    /** The same 404: one client returns it, the other one throws it. */
    @Test
    @Order(4)
    void notFound() {
        ResponseEntity<Booking> response = client.getForEntity("/bookings/99", Booking.class);
        System.out.println("TestRestTemplate returns: " + response.getStatusCodeValue());

        String url = "http://127.0.0.1:" + port + "/bookings/99";
        var error = assertThrows(HttpClientErrorException.class,
                () -> new RestTemplate().getForEntity(url, Booking.class));
        System.out.println("RestTemplate throws: HttpClientErrorException, " + error.getRawStatusCode());

        assertEquals(404, response.getStatusCodeValue());
        assertEquals(404, error.getRawStatusCode());
    }
}

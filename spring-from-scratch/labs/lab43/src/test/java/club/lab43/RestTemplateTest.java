package club.lab43;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import club.lab43.client.ClientApplication;
import club.lab43.server.ServerApplication;
import java.net.ConnectException;
import java.net.URI;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

class RestTemplateTest {

    /** The same answer, asked for as text and as an object. */
    @Test
    @Order(1)
    void readBooking() {
        try (var server = startServer(); var client = startClient(server)) {
            RestTemplate template = client.getBean(RestTemplate.class);

            String text = template.getForObject("/bookings/{id}", String.class, 1);
            Booking booking = template.getForObject("/bookings/{id}", Booking.class, 1);

            System.out.println("As text: " + text);
            System.out.println("As an object: " + booking);

            assertEquals("{\"id\":1,\"memberId\":1,\"court\":2}", text);
            assertEquals(new Booking(1, 1, 2), booking);
        }
    }

    /** The whole response: the status, the headers and the body, already converted. */
    @Test
    @Order(2)
    void wholeResponse() {
        try (var server = startServer(); var client = startClient(server)) {
            RestTemplate template = client.getBean(RestTemplate.class);

            ResponseEntity<Booking> response = template.getForEntity("/bookings/{id}", Booking.class, 1);

            System.out.println("Status: " + response.getStatusCode());
            System.out.println("Content-Type: " + response.getHeaders().getContentType());
            System.out.println("Body: " + response.getBody());

            assertEquals(HttpStatus.OK, response.getStatusCode());
            assertEquals(MediaType.APPLICATION_JSON, response.getHeaders().getContentType());
            assertEquals(new Booking(1, 1, 2), response.getBody());
        }
    }

    /** Creates a booking. What comes back is where it was left, and with that address it is read. */
    @Test
    @Order(3)
    void createBooking() {
        try (var server = startServer(); var client = startClient(server)) {
            RestTemplate template = client.getBean(RestTemplate.class);

            URI location = template.postForLocation("/bookings", new Booking(0, 2, 3));
            Booking created = template.getForObject(location.toString(), Booking.class); // as text, the builder adds the server

            System.out.println("Location: " + location);
            System.out.println("Created: " + created);

            assertEquals(URI.create("/bookings/3"), location);
            assertEquals(new Booking(3, 2, 3), created);
        }
    }

    /** The same address, passed as a URI: nobody adds the server to it, and the request does not leave. */
    @Test
    @Order(3)
    void locationAsUri() {
        try (var server = startServer(); var client = startClient(server)) {
            RestTemplate template = client.getBean(RestTemplate.class);

            URI location = template.postForLocation("/bookings", new Booking(0, 2, 3));
            var error = assertThrows(IllegalArgumentException.class, () -> template.getForObject(location, Booking.class));

            System.out.println(error.getMessage());

            assertEquals("URI is not absolute", error.getMessage());
        }
    }

    /** put and delete return nothing: what they did is seen by reading again. */
    @Test
    @Order(4)
    void changeAndDelete() {
        try (var server = startServer(); var client = startClient(server)) {
            RestTemplate template = client.getBean(RestTemplate.class);

            template.put("/bookings/{id}", new Booking(1, 1, 4), 1);
            template.delete("/bookings/{id}", 2);
            Booking[] left = template.getForObject("/bookings", Booking[].class);

            System.out.println("Bookings left: " + left.length);
            System.out.println("The first one: " + left[0]);

            assertEquals(1, left.length);
            assertEquals(new Booking(1, 1, 4), left[0]);
        }
    }

    /** The general method: you say the verb, and the whole response comes back. */
    @Test
    @Order(5)
    void deleteWithExchange() {
        try (var server = startServer(); var client = startClient(server)) {
            RestTemplate template = client.getBean(RestTemplate.class);

            ResponseEntity<Void> response =
                    template.exchange("/bookings/{id}", HttpMethod.DELETE, null, Void.class, 2);

            System.out.println("Status: " + response.getStatusCode());
            System.out.println("Body: " + response.getBody());

            assertEquals(HttpStatus.NO_CONTENT, response.getStatusCode());
            assertEquals(null, response.getBody());
        }
    }

    /** Booking 99 does not exist: the server answers 404, and the client gets an exception. */
    @Test
    @Order(6)
    void notFound() {
        try (var server = startServer(); var client = startClient(server)) {
            RestTemplate template = client.getBean(RestTemplate.class);

            var error = assertThrows(HttpClientErrorException.class,
                    () -> template.getForObject("/bookings/{id}", Booking.class, 99));

            System.out.println("Status: " + error.getStatusCode());
            System.out.println("Message: " + error.getMessage());
            family(error).forEach(System.out::println);

            assertEquals(HttpStatus.NOT_FOUND, error.getStatusCode());
            assertEquals("404 : [no body]", error.getMessage());
            assertEquals(List.of("NotFound", "HttpClientErrorException", "HttpStatusCodeException",
                    "RestClientResponseException", "RestClientException"), family(error));
        }
    }

    /** Asking for the whole response does not avoid the exception. */
    @Test
    @Order(6)
    void notFoundWithEntity() {
        try (var server = startServer(); var client = startClient(server)) {
            RestTemplate template = client.getBean(RestTemplate.class);

            var error = assertThrows(HttpClientErrorException.class,
                    () -> template.getForEntity("/bookings/{id}", Booking.class, 99));

            System.out.println("Status: " + error.getStatusCode());

            assertEquals(HttpStatus.NOT_FOUND, error.getStatusCode());
        }
    }

    /** Two other failures: the server answers that it failed, and there is no server at all. */
    @Test
    @Order(7)
    void otherFailures() {
        try (var server = startServer(); var client = startClient(server)) {
            RestTemplate template = client.getBean(RestTemplate.class);

            var failed = assertThrows(RestClientException.class, () -> template.getForObject("/report", String.class));
            server.close(); // from here on, nobody listens on that port
            var nobody = assertThrows(RestClientException.class, () -> template.getForObject("/report", String.class));

            System.out.println("It failed: " + family(failed));
            System.out.println("Nobody there: " + family(nobody));
            System.out.println("Cause: " + nobody.getCause().getClass().getSimpleName());

            assertEquals(HttpServerErrorException.InternalServerError.class, failed.getClass());
            assertEquals(ResourceAccessException.class, nobody.getClass());
            assertEquals(ConnectException.class, nobody.getCause().getClass());
        }
    }

    /** The class of an exception and its parents, up to the one that all the errors of the client share. */
    static List<String> family(RestClientException error) {
        List<String> names = new ArrayList<>();
        for (Class<?> type = error.getClass(); RestClientException.class.isAssignableFrom(type); type = type.getSuperclass()) {
            names.add(type.getSimpleName());
        }
        return names;
    }

    /** The application of the club, on any port that is free. */
    static ServletWebServerApplicationContext startServer() {
        return (ServletWebServerApplicationContext) SpringApplication.run(ServerApplication.class, "--server.port=0");
    }

    /** The other application, with no server of its own, told where the first one is. */
    static ConfigurableApplicationContext startClient(ServletWebServerApplicationContext server) {
        return SpringApplication.run(ClientApplication.class, "--spring.main.web-application-type=none",
                "--club.url=http://127.0.0.1:" + server.getWebServer().getPort());
    }
}

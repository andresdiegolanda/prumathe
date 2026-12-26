package club.lab42;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpRequest.BodyPublishers;
import java.net.http.HttpResponse;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;

/** Each experiment starts the application again, so it always finds the same two bookings. */
class OtherVerbsTest {

    /** POST creates, and the response says where the new booking is. */
    @Test
    @Order(1)
    void createsBooking() throws Exception {
        try (var context = start("--server.port=0")) { // 0: any port that is free
            String body = "{\"memberId\":2,\"court\":3}";
            HttpResponse<String> created = send(context, "POST", "/bookings", body);
            String location = created.headers().firstValue("Location").orElse("none");
            HttpResponse<String> found = send(context, "GET", location, "");

            System.out.println("POST: " + created.statusCode());
            System.out.println("Location: " + location);
            System.out.println("GET " + location + ": " + found.body());

            assertEquals(201, created.statusCode());
            assertEquals("/bookings/3", location);
            assertEquals("{\"id\":3,\"memberId\":2,\"court\":3}", found.body());
            // The body brings no id, so the object that the controller receives has a 0.
            assertEquals(0, context.getBean(ObjectMapper.class).readValue(body, Booking.class).id());
        }
    }

    /** PUT replaces the booking of that address, and its response has no body. */
    @Test
    @Order(2)
    void changesBooking() throws Exception {
        try (var context = start("--server.port=0")) {
            HttpResponse<String> changed = send(context, "PUT", "/bookings/1", "{\"memberId\":1,\"court\":4}");
            HttpResponse<String> found = send(context, "GET", "/bookings/1", "");

            System.out.println("PUT: " + changed.statusCode());
            System.out.println("Is there a body? " + !changed.body().isEmpty());
            System.out.println("GET /bookings/1: " + found.body());

            assertEquals(204, changed.statusCode());
            assertEquals("", changed.body());
            assertEquals("{\"id\":1,\"memberId\":1,\"court\":4}", found.body());
        }
    }

    /** The same method, without saying the status: the booking changes too, and it is a 200. */
    @Test
    @Order(2)
    void withoutStatus() throws Exception {
        try (var context = start("--server.port=0")) {
            HttpResponse<String> changed = send(context, "PUT", "/draft/bookings/1", "{\"memberId\":1,\"court\":4}");
            HttpResponse<String> found = send(context, "GET", "/bookings/1", "");

            System.out.println("PUT: " + changed.statusCode());
            System.out.println("Is there a body? " + !changed.body().isEmpty());
            System.out.println("GET /bookings/1: " + found.body());

            assertEquals(200, changed.statusCode());
            assertEquals("", changed.body());
            assertEquals("{\"id\":1,\"memberId\":1,\"court\":4}", found.body());
        }
    }

    /** DELETE takes it away: from then on, that address answers 404. */
    @Test
    @Order(3)
    void deletesBooking() throws Exception {
        try (var context = start("--server.port=0")) {
            int deleted = send(context, "DELETE", "/bookings/2", "").statusCode();
            int found = send(context, "GET", "/bookings/2", "").statusCode();
            int again = send(context, "DELETE", "/bookings/2", "").statusCode();
            String left = send(context, "GET", "/bookings", "").body();

            System.out.println("DELETE: " + deleted);
            System.out.println("GET /bookings/2: " + found);
            System.out.println("DELETE again: " + again);
            System.out.println("Left: " + left);

            assertEquals(204, deleted);
            assertEquals(404, found);
            assertEquals(404, again);
            assertEquals("[{\"id\":1,\"memberId\":1,\"court\":2}]", left);
        }
    }

    /** The same request, sent twice: the second PUT adds nothing, and the second POST does. */
    @Test
    @Order(4)
    void sendsTwice() throws Exception {
        try (var context = start("--server.port=0")) {
            BookingRepository bookings = context.getBean(BookingRepository.class);
            int before = bookings.all().size();

            send(context, "PUT", "/bookings/1", "{\"memberId\":1,\"court\":4}");
            send(context, "PUT", "/bookings/1", "{\"memberId\":1,\"court\":4}");
            int afterPut = bookings.all().size();

            send(context, "POST", "/bookings", "{\"memberId\":2,\"court\":3}");
            send(context, "POST", "/bookings", "{\"memberId\":2,\"court\":3}");
            int afterPost = bookings.all().size();

            System.out.println("Bookings at the start: " + before);
            System.out.println("After the same PUT twice: " + afterPut);
            System.out.println("After the same POST twice: " + afterPost);

            assertEquals(2, before);
            assertEquals(2, afterPut);
            assertEquals(4, afterPost);
        }
    }

    /** An exception that nobody converts: for whoever asks, the server failed. */
    @Test
    @Order(5)
    void nobodyConverts() throws Exception {
        try (var context = start("--server.port=0")) {
            HttpResponse<String> response = send(context, "GET", "/draft/bookings/9", "");
            String body = withoutTime(response.body());

            System.out.println("Status: " + response.statusCode());
            System.out.println("Body: " + body);

            assertEquals(500, response.statusCode());
            assertEquals("{\"status\":500,\"error\":\"Internal Server Error\",\"path\":\"/draft/bookings/9\"}", body);
        }
    }

    /** With @ResponseStatus on the exception, the status is the one it says. Boot writes the body. */
    @Test
    @Order(6)
    void statusOnException() throws Exception {
        try (var context = start("--server.port=0")) {
            HttpResponse<String> response = send(context, "GET", "/bookings/9", "");
            String body = withoutTime(response.body());

            System.out.println("Status: " + response.statusCode());
            System.out.println("Body: " + body);

            assertEquals(404, response.statusCode());
            assertEquals("{\"status\":404,\"error\":\"Not Found\",\"path\":\"/bookings/9\"}", body);
        }
    }

    /** With an @ExceptionHandler, the club writes the whole response. */
    @Test
    @Order(7)
    void handlerConverts() throws Exception {
        try (var context = start("--server.port=0", "--spring.profiles.active=own-errors")) {
            HttpResponse<String> response = send(context, "GET", "/bookings/9", "");

            System.out.println("Status: " + response.statusCode());
            System.out.println("Body: " + response.body());

            assertEquals(404, response.statusCode());
            assertEquals("{\"problem\":\"There is no booking 9\"}", response.body());
        }
    }

    /** Starts the application as its main method does. */
    static ServletWebServerApplicationContext start(String... args) {
        return (ServletWebServerApplicationContext) SpringApplication.run(ClubApplication.class, args);
    }

    /** Sends a request over HTTP. If it has a body, a header says that it is JSON. */
    static HttpResponse<String> send(ServletWebServerApplicationContext context, String verb, String path, String body)
            throws Exception {
        URI address = URI.create("http://127.0.0.1:" + context.getWebServer().getPort() + path);
        HttpRequest.Builder request = HttpRequest.newBuilder(address);
        if (body.isEmpty()) {
            request.method(verb, BodyPublishers.noBody());
        } else {
            request.method(verb, BodyPublishers.ofString(body)).header("Content-Type", "application/json");
        }
        return HttpClient.newHttpClient().send(request.build(), HttpResponse.BodyHandlers.ofString());
    }

    /** The error that Boot writes also brings the time, which is different on each run. */
    static String withoutTime(String body) {
        return body.replaceFirst("\"timestamp\":\"[^\"]*\",", "");
    }
}

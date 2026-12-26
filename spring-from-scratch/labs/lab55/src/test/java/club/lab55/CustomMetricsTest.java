package club.lab55;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.jayway.jsonpath.JsonPath;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.simple.SimpleMeterRegistry;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpRequest.BodyPublishers;
import java.net.http.HttpResponse;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;

class CustomMetricsTest {

    static final String MADE = "/actuator/metrics/club.bookings.made";
    static final String NOW = "/actuator/metrics/club.bookings.now";
    static final String TIME = "/actuator/metrics/club.bookings.time";

    /** Without Spring: a registry in memory, the service, and three bookings. */
    @Test
    @Order(1)
    void countsByHand() {
        MeterRegistry registry = new SimpleMeterRegistry();
        BookingService service = new BookingService(registry);
        service.book(1, 2);
        service.book(2, 2);
        service.book(3, 1);

        int counters = registry.get("club.bookings.made").counters().size();
        System.out.println("Counters with that name: " + counters);

        double court1 = registry.get("club.bookings.made").tag("court", "1").counter().count();
        double court2 = registry.get("club.bookings.made").tag("court", "2").counter().count();
        System.out.println("Court 1: " + court1);
        System.out.println("Court 2: " + court2);

        assertEquals(2, counters);
        assertEquals(1.0, court1);
        assertEquals(2.0, court2);
    }

    /** Another tag, with the id of the booking: every booking has a counter of its own. */
    @Test
    @Order(1)
    void tagByBooking() {
        MeterRegistry registry = new SimpleMeterRegistry();
        for (int id = 1; id <= 3; id++) {
            registry.counter("club.bookings.made", "booking", String.valueOf(id)).increment();
        }

        int counters = registry.get("club.bookings.made").counters().size();
        System.out.println("Counters with that name: " + counters);

        assertEquals(3, counters);
    }

    /** The counter, read from outside: before any booking, and after three. */
    @Test
    @Order(2)
    void readsCounter() throws Exception {
        try (var context = start()) {
            int port = context.getWebServer().getPort();
            int before = get(port, MADE).statusCode();
            book(port, 1, 2);
            book(port, 2, 2);
            book(port, 3, 1);
            HttpResponse<String> after = get(port, MADE);
            String measurements = JsonPath.read(after.body(), "$.measurements").toString();
            String tags = JsonPath.read(after.body(), "$.availableTags").toString();

            System.out.println("Before any booking: status " + before);
            System.out.println("After three: status " + after.statusCode());
            System.out.println("measurements: " + measurements);
            System.out.println("availableTags: " + tags);

            assertEquals(404, before);
            assertEquals(200, after.statusCode());
            assertEquals("[{\"statistic\":\"COUNT\",\"value\":3.0}]", measurements);
            assertEquals("[{\"tag\":\"court\",\"values\":[\"1\",\"2\"]}]", tags);
        }
    }

    /** The same address with ?tag= at the end: only the counters with that tag. */
    @Test
    @Order(3)
    void filtersByTag() throws Exception {
        try (var context = start()) {
            int port = context.getWebServer().getPort();
            book(port, 1, 2);
            book(port, 2, 2);
            book(port, 3, 1);

            double all = value(port, MADE, "COUNT");
            double court1 = value(port, MADE + "?tag=court:1", "COUNT");
            double court2 = value(port, MADE + "?tag=court:2", "COUNT");
            int court9 = get(port, MADE + "?tag=court:9").statusCode();

            System.out.println("No filter: " + all);
            System.out.println("?tag=court:1: " + court1);
            System.out.println("?tag=court:2: " + court2);
            System.out.println("?tag=court:9: status " + court9);

            assertEquals(3.0, all);
            assertEquals(1.0, court1);
            assertEquals(2.0, court2);
            assertEquals(404, court9);
        }
    }

    /** A booking and a cancellation: the counter only goes up; the gauge goes up and down. */
    @Test
    @Order(4)
    void upAndDown() throws Exception {
        try (var context = start()) {
            int port = context.getWebServer().getPort();
            double nowAtStart = value(port, NOW, "VALUE");
            book(port, 2, 2);
            double madeAfterBooking = value(port, MADE, "COUNT");
            double nowAfterBooking = value(port, NOW, "VALUE");
            cancel(port, 1);
            double madeAfterCancelling = value(port, MADE, "COUNT");
            double nowAfterCancelling = value(port, NOW, "VALUE");

            System.out.println("At startup: now " + nowAtStart);
            System.out.println("After booking: made " + madeAfterBooking + ", now " + nowAfterBooking);
            System.out.println("After cancelling: made " + madeAfterCancelling + ", now " + nowAfterCancelling);

            assertEquals(2.0, nowAtStart);
            assertEquals(1.0, madeAfterBooking);
            assertEquals(3.0, nowAfterBooking);
            assertEquals(1.0, madeAfterCancelling);
            assertEquals(2.0, nowAfterCancelling);
        }
    }

    /** A timer: how many, how long in total, and the longest. The times change in each run. */
    @Test
    @Order(5)
    void measuresTime() throws Exception {
        try (var context = start()) {
            int port = context.getWebServer().getPort();
            book(port, 1, 2);
            book(port, 2, 2);
            book(port, 3, 1);

            String body = get(port, TIME).body();
            List<String> statistics = JsonPath.read(body, "$.measurements[*].statistic");
            String unit = JsonPath.read(body, "$.baseUnit");
            double count = value(port, TIME, "COUNT");
            double total = value(port, TIME, "TOTAL_TIME");

            System.out.println("It keeps: " + String.join(", ", statistics));
            System.out.println("Unit: " + unit);
            System.out.println("COUNT: " + count);
            System.out.println("Is TOTAL_TIME more than zero? " + (total > 0));

            assertEquals(List.of("COUNT", "TOTAL_TIME", "MAX"), statistics);
            assertEquals("seconds", unit);
            assertEquals(3.0, count);
            assertTrue(total > 0);
        }
    }

    /** Metrics that the club did not write. The one of the requests waits for the first request. */
    @Test
    @Order(6)
    void comesWithBoot() throws Exception {
        try (var context = start()) {
            int port = context.getWebServer().getPort();
            List<String> first = names(port);
            List<String> second = names(port);

            for (String name : List.of("jvm.memory.used", "process.uptime", "system.cpu.count", "logback.events")) {
                System.out.println(name + ": " + first.contains(name));
                assertTrue(first.contains(name));
            }
            System.out.println("http.server.requests: " + first.contains("http.server.requests"));
            System.out.println("http.server.requests, asking again: " + second.contains("http.server.requests"));

            assertFalse(first.contains("http.server.requests"));
            assertTrue(second.contains("http.server.requests"));
        }
    }

    /** Starts the application as its main method does, on any port that is free. */
    static ServletWebServerApplicationContext start() {
        return (ServletWebServerApplicationContext) SpringApplication.run(ClubApplication.class, "--server.port=0");
    }

    /** The names of all the metrics that there are now. */
    static List<String> names(int port) throws Exception {
        return JsonPath.read(get(port, "/actuator/metrics").body(), "$.names");
    }

    /** One number of a metric, by the name of its statistic. */
    static double value(int port, String path, String statistic) throws Exception {
        List<Double> values = JsonPath.read(get(port, path).body(),
                "$.measurements[?(@.statistic == '" + statistic + "')].value");
        return values.get(0);
    }

    static void book(int port, int memberId, int court) throws Exception {
        String booking = "{\"memberId\":" + memberId + ",\"court\":" + court + "}";
        HttpResponse<String> response = send(HttpRequest.newBuilder(uri(port, "/bookings"))
                .header("Content-Type", "application/json").POST(BodyPublishers.ofString(booking)));
        assertEquals(201, response.statusCode());
    }

    static void cancel(int port, int id) throws Exception {
        HttpResponse<String> response = send(HttpRequest.newBuilder(uri(port, "/bookings/" + id)).DELETE());
        assertEquals(204, response.statusCode());
    }

    static HttpResponse<String> get(int port, String path) throws Exception {
        return send(HttpRequest.newBuilder(uri(port, path)));
    }

    static URI uri(int port, String path) {
        return URI.create("http://127.0.0.1:" + port + path);
    }

    static HttpResponse<String> send(HttpRequest.Builder request) throws Exception {
        return HttpClient.newHttpClient().send(request.build(), HttpResponse.BodyHandlers.ofString());
    }
}

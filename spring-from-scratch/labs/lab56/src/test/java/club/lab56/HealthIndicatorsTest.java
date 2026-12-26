package club.lab56;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.actuate.health.HealthIndicator;
import org.springframework.boot.actuate.health.Status;
import org.springframework.boot.actuate.health.StatusAggregator;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.context.support.GenericApplicationContext;

class HealthIndicatorsTest {

    /** The same libraries and properties, and not one class of the club: only what Boot brings. */
    @Test
    @Order(1)
    void onlyBoot() throws Exception {
        try (var context = start(new SpringApplication(NothingOfTheClub.class))) {
            Answer health = get(context, "/actuator/health");

            System.out.println("Components: " + health.components());
            System.out.println("Total: " + health.status());

            assertEquals(List.of("diskSpace", "ping"), health.components());
            assertEquals("UP", health.status());
        }
    }

    /** The application of the club: its indicator is a bean, and health has one more component. */
    @Test
    @Order(2)
    void oneMore() throws Exception {
        try (var context = start(new SpringApplication(ClubApplication.class))) {
            String bean = context.getBeanNamesForType(PaymentGatewayHealthIndicator.class)[0];
            Answer health = get(context, "/actuator/health");
            Answer ours = get(context, "/actuator/health/paymentGateway");

            System.out.println("Bean: " + bean);
            System.out.println("Components: " + health.components());
            System.out.println("Ours: " + ours.body());

            assertEquals("paymentGatewayHealthIndicator", bean);
            assertEquals(List.of("diskSpace", "paymentGateway", "ping"), health.components());
            assertEquals("{\"status\":\"UP\",\"details\":{\"answer\":\"ready\"}}", ours.body());
        }
    }

    /** The same class in a bean called cards. That name has no suffix, so the component is cards. */
    @Test
    void anotherName() throws Exception {
        SpringApplication application = new SpringApplication(NothingOfTheClub.class);
        application.addInitializers(context -> ((GenericApplicationContext) context).registerBean(
                "cards", HealthIndicator.class, () -> new PaymentGatewayHealthIndicator(new PaymentGateway())));
        try (var context = start(application)) {
            Answer health = get(context, "/actuator/health");

            System.out.println("Components: " + health.components());

            assertEquals(List.of("cards", "diskSpace", "ping"), health.components());
        }
    }

    /** The gateway breaks while the application runs. Nothing is restarted. */
    @Test
    @Order(3)
    void gatewayBreaks() throws Exception {
        try (var context = start(new SpringApplication(ClubApplication.class))) {
            Answer before = get(context, "/actuator/health");
            context.getBean(PaymentGateway.class).answerFromNowOn("broken");
            Answer after = get(context, "/actuator/health");

            System.out.println("Before: " + before.status() + ", HTTP " + before.code());
            System.out.println("After: " + after.status() + ", HTTP " + after.code());
            for (String component : after.components()) {
                System.out.println("  " + component + ": " + after.statusOf(component));
            }

            assertEquals("UP", before.status());
            assertEquals(200, before.code());
            assertEquals("DOWN", after.status());
            assertEquals(503, after.code());
            assertEquals("UP", after.statusOf("diskSpace"));
            assertEquals("DOWN", after.statusOf("paymentGateway"));
            assertEquals("UP", after.statusOf("ping"));
        }
    }

    /** The four statuses, one by one, asking only for the component of the club. */
    @Test
    @Order(4)
    void fourStatuses() throws Exception {
        try (var context = start(new SpringApplication(ClubApplication.class))) {
            List<String> seen = new ArrayList<>();
            for (String answer : List.of("ready", "maintenance", "broken", "blah")) {
                context.getBean(PaymentGateway.class).answerFromNowOn(answer);
                Answer ours = get(context, "/actuator/health/paymentGateway");
                seen.add(answer + ": " + ours.status() + ", HTTP " + ours.code());
            }

            seen.forEach(System.out::println);

            assertEquals(List.of("ready: UP, HTTP 200", "maintenance: OUT_OF_SERVICE, HTTP 503",
                    "broken: DOWN, HTTP 503", "blah: UNKNOWN, HTTP 200"), seen);
        }
    }

    /** One component is UNKNOWN and the other two are UP. Which one is the total? */
    @Test
    @Order(5)
    void unknownAndUp() throws Exception {
        try (var context = start(new SpringApplication(ClubApplication.class))) {
            context.getBean(PaymentGateway.class).answerFromNowOn("blah");
            Answer health = get(context, "/actuator/health");
            List<String> order = severity(context.getBean(StatusAggregator.class));

            System.out.println("paymentGateway: " + health.statusOf("paymentGateway"));
            System.out.println("Total: " + health.status());
            System.out.println("Order: " + order);

            assertEquals("UNKNOWN", health.statusOf("paymentGateway"));
            assertEquals("UP", health.status());
            assertEquals(List.of("DOWN", "OUT_OF_SERVICE", "UP", "UNKNOWN"), order);
        }
    }

    /** The same statuses with an order of our own, where UNKNOWN goes before UP. */
    @Test
    @Order(6)
    void anotherOrder() throws Exception {
        try (var context = start(new SpringApplication(ClubApplication.class),
                "--management.endpoint.health.status.order=down,out-of-service,unknown,up")) {
            context.getBean(PaymentGateway.class).answerFromNowOn("blah");
            Answer health = get(context, "/actuator/health");
            List<String> order = severity(context.getBean(StatusAggregator.class));

            System.out.println("Order: " + order);
            System.out.println("Total: " + health.status() + ", HTTP " + health.code());

            assertEquals(List.of("DOWN", "OUT_OF_SERVICE", "UNKNOWN", "UP"), order);
            assertEquals("UNKNOWN", health.status());
            assertEquals(200, health.code());
        }
    }

    /** An application with the auto-configuration of Boot and nothing else. */
    @EnableAutoConfiguration
    static class NothingOfTheClub {
    }

    /** Asks the bean that chooses the total: it picks one of the four, that one leaves, and it picks again. */
    static List<String> severity(StatusAggregator aggregator) {
        List<Status> left = new ArrayList<>(List.of(Status.UNKNOWN, Status.UP, Status.OUT_OF_SERVICE, Status.DOWN));
        List<String> order = new ArrayList<>();
        while (!left.isEmpty()) {
            Status chosen = aggregator.getAggregateStatus(left.toArray(new Status[0]));
            order.add(chosen.getCode());
            left.remove(chosen);
        }
        return order;
    }

    /** Starts it on any port that is free. */
    static ServletWebServerApplicationContext start(SpringApplication application, String... more) {
        List<String> args = new ArrayList<>(List.of(more));
        args.add("--server.port=0");
        return (ServletWebServerApplicationContext) application.run(args.toArray(new String[0]));
    }

    static Answer get(ServletWebServerApplicationContext context, String path) throws Exception {
        URI address = URI.create("http://127.0.0.1:" + context.getWebServer().getPort() + path);
        HttpResponse<String> response = HttpClient.newHttpClient().send(
                HttpRequest.newBuilder(address).build(), HttpResponse.BodyHandlers.ofString());
        return new Answer(response.statusCode(), response.body());
    }

    /** What the endpoint answered: the HTTP code and the JSON. */
    record Answer(int code, String body) {

        String status() throws Exception {
            return json().get("status").asText();
        }

        List<String> components() throws Exception {
            List<String> names = new ArrayList<>();
            json().get("components").fieldNames().forEachRemaining(names::add);
            return names;
        }

        String statusOf(String component) throws Exception {
            return json().get("components").get(component).get("status").asText();
        }

        private JsonNode json() throws Exception {
            return new ObjectMapper().readTree(body);
        }
    }
}

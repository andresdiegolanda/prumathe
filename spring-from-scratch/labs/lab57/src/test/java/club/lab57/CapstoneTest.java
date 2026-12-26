package club.lab57;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpRequest.BodyPublishers;
import java.net.http.HttpResponse;
import java.net.http.HttpResponse.BodyHandlers;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.jdbc.core.JdbcTemplate;

/** What the club expects from its application, asked from outside. Each experiment starts it again, with its data as new. */
class CapstoneTest {

    /** The club opens, and the money of a fee goes through the bank. */
    @Test
    @Order(2)
    void clubOpens() throws Exception {
        try (var club = start()) {
            int answer = send(club, "bruno", "POST", "/fees/1/payment").statusCode();
            int charged = club.getBean(BankGateway.class).charged();
            String gateway = json(send(club, "carla", "GET", "/actuator/health/paymentGateway"))
                    .at("/details/answer").asText();

            System.out.println("bruno collects fee 1: " + answer);
            System.out.println("Charged by the bank: " + charged);
            System.out.println("Health looks at a gateway that says: " + gateway);

            assertEquals(204, answer, "Collecting fee 1");
            assertEquals(50, charged, "What the bank charged for fee 1");
            assertEquals("ready", gateway, "What the gateway that health looks at says");
        }
    }

    /** At the end of the month, each fee is collected whole or stays as it was. */
    @Test
    @Order(4)
    void monthEnd() throws Exception {
        try (var club = start()) {
            var report = send(club, "bruno", "POST", "/month-end");

            System.out.println("The report: " + report.body());
            String ana = say(club, 1);
            String carla = say(club, 4);

            assertEquals(200, report.statusCode(), "Closing the month");
            assertEquals("paid, payments: 1", ana, "Fee 1, which the bank charged");
            assertEquals("pending, payments: 0", carla, "Fee 4, for which the bank did not answer");
        }
    }

    /** The bank says no to one card, and the fee stays as it was. */
    @Test
    @Order(5)
    void rejectedCard() throws Exception {
        try (var club = start()) {
            int answer = send(club, "bruno", "POST", "/fees/3/payment").statusCode();

            System.out.println("bruno collects fee 3: " + answer);
            String fee = say(club, 3);

            assertEquals(402, answer, "Collecting a fee with a card without funds");
            assertEquals("pending, payments: 0", fee, "Fee 3, which the bank rejected");
        }
    }

    /** Whoever signs in can book a court. Only the administrator cancels a booking. */
    @Test
    @Order(6)
    void cancelBooking() throws Exception {
        try (var club = start()) {
            assertEquals(403, ask(club, "ana", "DELETE", "/bookings/2"), "Ana cancels the booking of Carla");
            assertEquals(403, ask(club, "ana", "DELETE", "/bookings/2/"), "Ana cancels it with a slash at the end");
            assertEquals(200, ask(club, "nobody", "GET", "/bookings"), "The list of bookings, without signing in");
            assertEquals(200, ask(club, "ana", "GET", "/bookings/2"), "Ana looks at the booking of Carla");
            assertEquals(201, ask(club, "ana", "POST", "/bookings"), "Ana books a court");
            assertEquals(204, ask(club, "carla", "DELETE", "/bookings/2"), "Carla cancels her booking");
        }
    }

    /** Ana tries every address that Actuator has. The club wants her to see only whether it is well. */
    @Test
    @Order(7)
    void curiousMember() throws Exception {
        try (var club = start()) {
            List<String> opened = new ArrayList<>();
            boolean found = false;
            for (JsonNode link : json(send(club, "carla", "GET", "/actuator")).path("_links")) {
                // Some addresses end in the name of what is asked for: Ana asks for the one that interests her.
                String path = URI.create(link.path("href").asText().replaceAll("\\{.*", "club.gateway.url")).getPath();
                if (!path.startsWith("/actuator/health")) {
                    var answer = send(club, "ana", "GET", path);
                    found |= answer.body().contains("10.0.0.7");
                    if (answer.statusCode() == 200) {
                        opened.add(path);
                    }
                }
            }

            System.out.println("Does ana find where the bank charges? " + found);
            assertFalse(found, "Ana finds the address of the bank");
            System.out.println("What ana opens, besides health: " + opened);
            assertEquals(List.of(), opened, "What ana opens, besides health");

            assertEquals(200, ask(club, "nobody", "GET", "/actuator/health"), "Health, without signing in");
            assertEquals(200, ask(club, "carla", "GET", "/actuator/beans"), "The beans, for the administrator");
        }
    }

    // ------------------------------------------------------------ how the experiments ask

    /** Starts the whole application on any free port. */
    static ServletWebServerApplicationContext start() {
        try {
            return (ServletWebServerApplicationContext) SpringApplication.run(ClubApplication.class, "--server.port=0");
        } catch (RuntimeException e) {
            throw new AssertionError("The club does not open. The reason is above.");
        }
    }

    /** Prints what the tables say about a fee, for example "Fee 1: paid, payments: 1". */
    static String say(ServletWebServerApplicationContext club, int fee) {
        JdbcTemplate jdbc = club.getBean(JdbcTemplate.class);
        boolean paid = jdbc.queryForObject("SELECT paid FROM fee WHERE id = ?", Boolean.class, fee);
        int payments = jdbc.queryForObject("SELECT COUNT(*) FROM payment WHERE fee_id = ?", Integer.class, fee);
        String state = (paid ? "paid" : "pending") + ", payments: " + payments;
        System.out.println("Fee " + fee + ": " + state);
        return state;
    }

    /** Sends a request, prints its status and returns it. */
    static int ask(ServletWebServerApplicationContext club, String user, String verb, String path) throws Exception {
        int status = send(club, user, verb, path).statusCode();
        System.out.println(user + " " + verb + " " + path + ": " + status);
        return status;
    }

    /** One request over HTTP. A POST brings a booking; nobody sends no credentials. */
    static HttpResponse<String> send(ServletWebServerApplicationContext club, String user, String verb, String path)
            throws Exception {
        var request = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + club.getWebServer().getPort() + path))
                .header("Content-Type", "application/json")
                .method(verb, verb.equals("POST")
                        ? BodyPublishers.ofString("{\"memberId\":1,\"court\":3}") : BodyPublishers.noBody());
        if (!user.equals("nobody")) {
            request.header("Authorization",
                    "Basic " + Base64.getEncoder().encodeToString((user + ":club").getBytes()));
        }
        return HttpClient.newHttpClient().send(request.build(), BodyHandlers.ofString());
    }

    static JsonNode json(HttpResponse<String> answer) throws Exception {
        return new ObjectMapper().readTree(answer.body().isEmpty() ? "{}" : answer.body());
    }
}

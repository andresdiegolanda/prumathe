package club.lab41;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;

class GetControllerTest {

    /** One method answers for every member: the id is a piece of the path. */
    @Test
    @Order(1)
    void fromThePath() throws Exception {
        try (var context = start()) {
            var ana = get(context, "/members/1");
            var carla = get(context, "/members/3");

            assertEquals(200, ana.statusCode());
            assertEquals("{\"id\":1,\"name\":\"Ana\"}", ana.body());
            assertEquals("{\"id\":3,\"name\":\"Carla\"}", carla.body());
        }
    }

    /** All the bookings, and only the ones of the court that the query says. */
    @Test
    @Order(2)
    void fromTheQuery() throws Exception {
        try (var context = start()) {
            var all = get(context, "/bookings");
            var courtTwo = get(context, "/bookings/search?court=2");

            assertEquals("[{\"id\":1,\"memberId\":1,\"court\":2},{\"id\":2,\"memberId\":3,\"court\":1}]", all.body());
            assertEquals("[{\"id\":1,\"memberId\":1,\"court\":2}]", courtTwo.body());
        }
    }

    /** With order in the query, and without it: the default value takes its place. */
    @Test
    @Order(3)
    void defaultValue() throws Exception {
        try (var context = start()) {
            var desc = get(context, "/members?order=desc");
            var nothing = get(context, "/members");

            assertEquals("[{\"id\":3,\"name\":\"Carla\"},{\"id\":2,\"name\":\"Bruno\"},{\"id\":1,\"name\":\"Ana\"}]", desc.body());
            assertEquals("[{\"id\":1,\"name\":\"Ana\"},{\"id\":2,\"name\":\"Bruno\"},{\"id\":3,\"name\":\"Carla\"}]", nothing.body());
        }
    }

    /** The court is required. Without it, Spring answers and the log says why. */
    @Test
    @Order(4)
    void missingParameter() throws Exception {
        try (var context = start()) {
            var response = get(context, "/bookings/search");

            assertEquals(400, response.statusCode());
        }
    }

    /** A text that is not a number, in the query and in the path, for a parameter that is an int. */
    @Test
    @Order(5)
    void wrongType() throws Exception {
        try (var context = start()) {
            var query = get(context, "/bookings/search?court=two");
            var path = get(context, "/members/ana");

            assertEquals(400, query.statusCode());
            assertEquals(400, path.statusCode());
        }
    }

    /** The two ways of writing the same controller give the same response. */
    @Test
    @Order(6)
    void twoWays() throws Exception {
        try (var context = start()) {
            var rest = get(context, "/members/1");
            var longForm = get(context, "/long/members/1");

            assertEquals(200, longForm.statusCode());
            assertEquals(rest.body(), longForm.body());
            assertEquals(rest.headers().firstValue("Content-Type"), longForm.headers().firstValue("Content-Type"));
        }
    }

    /** With @Controller alone, what the method returns does not go to the body. */
    @Test
    @Order(7)
    void withoutResponseBody() throws Exception {
        try (var context = start()) {
            var response = get(context, "/forgetful/members/1");
            int calls = context.getBean(ForgetfulController.class).calls();

            System.out.println("Calls to its method: " + calls);

            assertEquals(404, response.statusCode());
            assertEquals(1, calls);
        }
    }

    /** Starts the application as its main method does, on any port that is free. */
    static ServletWebServerApplicationContext start() {
        return (ServletWebServerApplicationContext) SpringApplication.run(ClubApplication.class, "--server.port=0");
    }

    /** Asks for that address, as a browser would, and prints the address, the status and what arrived. */
    static HttpResponse<String> get(ServletWebServerApplicationContext context, String address) throws Exception {
        URI uri = URI.create("http://127.0.0.1:" + context.getWebServer().getPort() + address);
        var response = HttpClient.newHttpClient()
                .send(HttpRequest.newBuilder(uri).build(), HttpResponse.BodyHandlers.ofString());

        System.out.println("GET " + address + " -> " + response.statusCode());
        if (response.statusCode() == 200) {
            System.out.println(response.body());
        }
        return response;
    }
}

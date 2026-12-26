package club.lab54;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.actuate.autoconfigure.security.servlet.EndpointRequest;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.context.annotation.Import;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;

class SecureActuatorTest {

    /** The two starters and not one rule of the club. Only health is exposed, as if the file said nothing. */
    @Test
    @Order(1)
    void onlyStarters() throws Exception {
        try (var club = start(NoRules.class, "--management.endpoints.web.exposure.include=health")) {
            check(club, "/actuator/health", null, 200);
            check(club, "/actuator/env", null, 401);
            check(club, "/actuator/env", "ana", 404);

            // A browser says that it wants a page, and Boot sends it to the login form.
            HttpResponse<String> browser = get(club, "/actuator/env", null, "text/html");
            String form = URI.create(browser.headers().firstValue("Location").orElse("")).getPath();
            System.out.println("/actuator/env, nobody, in a browser: " + browser.statusCode() + " to " + form);
            assertEquals(302, browser.statusCode());
            assertEquals("/login", form);
        }
    }

    /** Still not one rule of the club, but now the file exposes env. Ana is a member, not an admin. */
    @Test
    @Order(2)
    void exposedWithoutRules() throws Exception {
        try (var club = start(NoRules.class)) {
            check(club, "/actuator/env", null, 401);
            check(club, "/actuator/env", "ana", 200);

            String url = json(club, "/actuator/env/club.gateway.url", "ana").at("/property/value").asText();
            System.out.println("What ana read: club.gateway.url=" + url);
            assertEquals("http://10.0.0.7/pay", url);
        }
    }

    /** A first rule of the club, and nothing about Actuator: the rules that Boot had put are gone. */
    @Test
    @Order(3)
    void clubRuleOnly() throws Exception {
        try (var club = start(ClubRuleOnly.class)) {
            check(club, "/bookings", "ana", 200);
            check(club, "/actuator/health", null, 401);
            check(club, "/actuator/env", "ana", 200);
        }
    }

    /** The rules of SecurityConfig: the Actuator rules go above the rule of the club. */
    @Test
    @Order(4)
    void actuatorRulesFirst() throws Exception {
        try (var club = start(ClubApplication.class)) {
            check(club, "/actuator/health", null, 200);
            check(club, "/actuator/env", null, 401);
            check(club, "/actuator/env", "ana", 403);
            check(club, "/actuator/env", "carla", 200);
            check(club, "/bookings", "ana", 200);

            // SecurityConfig has no login form: a browser gets the same 401 as a program.
            assertEquals(401, get(club, "/actuator/env", null, "text/html").statusCode());
        }
    }

    /** The same rules with the wide one on top: the rule of health is never reached. */
    @Test
    @Order(4)
    void wideRuleFirst() throws Exception {
        try (var club = start(WideRuleFirst.class)) {
            check(club, "/actuator/health", null, 401);
            check(club, "/actuator/health", "ana", 403);
            check(club, "/actuator/health", "carla", 200);
        }
    }

    /** The endpoints move to /manage. One list names the endpoints; the other one, their old path. */
    @Test
    @Order(5)
    void movedEndpoints() throws Exception {
        String moved = "--management.endpoints.web.base-path=/manage";
        System.out.println("With EndpointRequest");
        try (var club = start(ClubApplication.class, moved)) {
            check(club, "/manage/env", "ana", 403);
        }
        System.out.println("With /actuator/**");
        try (var club = start(RulesByPath.class, moved)) {
            check(club, "/manage/env", "ana", 200);
        }
    }

    /** The same request three times. What changes is who asks. */
    @Test
    @Order(6)
    void healthDetails() throws Exception {
        try (var club = start(ClubApplication.class)) {
            checkFields(club, null, "status");
            checkFields(club, "ana", "status");
            checkFields(club, "carla", "status", "components");

            List<String> components = names(json(club, "/actuator/health", "carla").get("components"));
            System.out.println("components: " + components);
            assertEquals(List.of("diskSpace", "ping"), components);
        }
    }

    /** Without management.endpoint.health.roles, any authenticated user is authorized. */
    @Test
    @Order(6)
    void detailsWithoutRoles() throws Exception {
        try (var club = start(ClubApplication.class, "--management.endpoint.health.roles=")) {
            checkFields(club, null, "status");
            checkFields(club, "ana", "status", "components");
            checkFields(club, "carla", "status", "components");
        }
    }

    // The same club, with other rules. Each class is used by one experiment.

    /** Its users and its controller, and no rule. */
    @EnableAutoConfiguration
    @Import({ClubUsers.class, BookingController.class})
    static class NoRules {
    }

    @Import(NoRules.class)
    static class ClubRuleOnly extends WebSecurityConfigurerAdapter {
        @Override
        protected void configure(HttpSecurity http) throws Exception {
            http.authorizeRequests()
                    .anyRequest().authenticated()
                    .and()
                .httpBasic();
        }
    }

    @Import(NoRules.class)
    static class WideRuleFirst extends WebSecurityConfigurerAdapter {
        @Override
        protected void configure(HttpSecurity http) throws Exception {
            http.authorizeRequests()
                    .requestMatchers(EndpointRequest.toAnyEndpoint()).hasRole("ADMIN")
                    .requestMatchers(EndpointRequest.to("health")).permitAll()
                    .anyRequest().authenticated()
                    .and()
                .httpBasic();
        }
    }

    @Import(NoRules.class)
    static class RulesByPath extends WebSecurityConfigurerAdapter {
        @Override
        protected void configure(HttpSecurity http) throws Exception {
            http.authorizeRequests()
                    .antMatchers("/actuator/health").permitAll()
                    .antMatchers("/actuator/**").hasRole("ADMIN")
                    .anyRequest().authenticated()
                    .and()
                .httpBasic();
        }
    }

    /** Starts the application on any port that is free. */
    static ServletWebServerApplicationContext start(Class<?> application, String... args) {
        List<String> all = new ArrayList<>(List.of(args));
        all.add("--server.port=0");
        return (ServletWebServerApplicationContext) SpringApplication.run(application, all.toArray(String[]::new));
    }

    /** Asks, prints the status and compares it. */
    static void check(ServletWebServerApplicationContext club, String path, String user, int expected) throws Exception {
        int status = get(club, path, user).statusCode();
        System.out.println(path + ", " + name(user) + ": " + status);
        assertEquals(expected, status);
    }

    /** Asks for health, prints the names of the fields of the answer and compares them. */
    static void checkFields(ServletWebServerApplicationContext club, String user, String... expected) throws Exception {
        List<String> fields = names(json(club, "/actuator/health", user));
        System.out.println(name(user) + ": " + fields);
        assertEquals(List.of(expected), fields);
    }

    /** A GET, as a program makes it: it asks for JSON. */
    static HttpResponse<String> get(ServletWebServerApplicationContext club, String path, String user) throws Exception {
        return get(club, path, user, "application/json");
    }

    /** With a user, it sends the name and the password as HTTP Basic does. It does not follow a redirect. */
    static HttpResponse<String> get(ServletWebServerApplicationContext club, String path, String user, String accept)
            throws Exception {
        URI address = URI.create("http://127.0.0.1:" + club.getWebServer().getPort() + path);
        HttpRequest.Builder request = HttpRequest.newBuilder(address).header("Accept", accept);
        if (user != null) {
            String credentials = Base64.getEncoder().encodeToString((user + ":club").getBytes());
            request.header("Authorization", "Basic " + credentials);
        }
        return HttpClient.newHttpClient().send(request.build(), HttpResponse.BodyHandlers.ofString());
    }

    static JsonNode json(ServletWebServerApplicationContext club, String path, String user) throws Exception {
        return new ObjectMapper().readTree(get(club, path, user).body());
    }

    static List<String> names(JsonNode node) {
        List<String> names = new ArrayList<>();
        node.fieldNames().forEachRemaining(names::add);
        return names;
    }

    static String name(String user) {
        return user == null ? "nobody" : user;
    }
}

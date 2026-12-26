package club.lab50;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.Base64;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;

class AuthenticationTest {

    /** Four requests to the same address: only the right name with its password gets in. */
    @Test
    @Order(1)
    void usersInMemory() throws Exception {
        try (var context = start("--server.port=0")) {
            int nobody = send(request(context)).statusCode();
            int right = send(as("ana", "club", context)).statusCode();
            int wrongPassword = send(as("ana", "tennis", context)).statusCode();
            int unknownUser = send(as("zoe", "club", context)).statusCode();

            System.out.println("without credentials: " + nobody);
            System.out.println("ana, club: " + right);
            System.out.println("ana, tennis: " + wrongPassword);
            System.out.println("zoe, club: " + unknownUser);

            assertEquals(401, nobody);
            assertEquals(200, right);
            assertEquals(401, wrongPassword);
            assertEquals(401, unknownUser);
        }
    }

    /** The same password, hashed twice: two different texts, and it matches both. */
    @Test
    @Order(2)
    void hashedTwice() {
        PasswordEncoder encoder = PasswordEncoderFactories.createDelegatingPasswordEncoder();
        String first = encoder.encode("club");
        String second = encoder.encode("club");

        System.out.println("Starts with: " + first.substring(0, 15));
        System.out.println("Length after the prefix: " + first.substring("{bcrypt}".length()).length());
        System.out.println("Are the two equal? " + first.equals(second));
        System.out.println("Does club match the first? " + encoder.matches("club", first));
        System.out.println("And the second? " + encoder.matches("club", second));
        System.out.println("Does Club match? " + encoder.matches("Club", first));

        assertTrue(first.startsWith("{bcrypt}$2a$10$"));
        assertEquals(60, first.substring("{bcrypt}".length()).length());
        assertNotEquals(first, second);
        assertTrue(encoder.matches("club", first));
        assertTrue(encoder.matches("club", second));
        assertFalse(encoder.matches("Club", first));
    }

    /** One encoder and three stored texts: the prefix says how to compare each one. */
    @Test
    @Order(3)
    void prefixDecides() {
        PasswordEncoder encoder = PasswordEncoderFactories.createDelegatingPasswordEncoder();
        String hashed = encoder.encode("club");
        String wrongPrefix = hashed.replace("{bcrypt}", "{noop}");

        System.out.println("{bcrypt} and the hash: " + encoder.matches("club", hashed));
        System.out.println("{noop} and the word club: " + encoder.matches("club", "{noop}club"));
        System.out.println("{noop} and the hash: " + encoder.matches("club", wrongPrefix));

        assertTrue(encoder.matches("club", hashed));
        assertTrue(encoder.matches("club", "{noop}club"));
        assertFalse(encoder.matches("club", wrongPrefix));
    }

    /** A password that was stored without a prefix: there is no way of knowing how to compare it. */
    @Test
    @Order(4)
    void withoutPrefix() {
        PasswordEncoder encoder = PasswordEncoderFactories.createDelegatingPasswordEncoder();

        var error = assertThrows(IllegalArgumentException.class, () -> encoder.matches("club", "club"));

        System.out.println(error.getClass().getSimpleName());
        System.out.println(error.getMessage());

        assertEquals("There is no PasswordEncoder mapped for the id \"null\"", error.getMessage());
    }

    /** The same address without credentials: a browser is sent to a form, a program gets a 401. */
    @Test
    @Order(5)
    void twoWaysOfAsking() throws Exception {
        try (var context = start("--server.port=0")) {
            var page = send(request(context).header("Accept", "text/html"));
            var json = send(request(context).header("Accept", "application/json"));
            String goTo = URI.create(page.headers().firstValue("Location").orElse("")).getPath();
            String asksFor = json.headers().firstValue("WWW-Authenticate").orElse("nothing");

            System.out.println("Accept text/html: " + page.statusCode() + ", Location " + goTo);
            System.out.println("Accept application/json: " + json.statusCode() + ", WWW-Authenticate " + asksFor);

            assertEquals(302, page.statusCode());
            assertEquals("/login", goTo);
            assertEquals(401, json.statusCode());
            assertEquals("Basic realm=\"Realm\"", asksFor);
        }
    }

    /** Another UserDetailsService, over the accounts of the club. Nothing else changes. */
    @Test
    @Order(7)
    void ownUsers() throws Exception {
        try (var context = start("--server.port=0", "--spring.profiles.active=accounts")) {
            String service = context.getBean(UserDetailsService.class).getClass().getSimpleName();
            int ana = send(as("ana", "club", context)).statusCode();
            int bruno = send(as("bruno", "club", context)).statusCode();
            int zoe = send(as("zoe", "club", context)).statusCode();

            System.out.println("Who finds the users: " + service);
            System.out.println("ana, stored with {bcrypt}: " + ana);
            System.out.println("bruno, stored with {noop}: " + bruno);
            System.out.println("zoe, not in the accounts: " + zoe);

            assertEquals("AccountUserDetailsService", service);
            assertEquals(200, ana);
            assertEquals(200, bruno);
            assertEquals(401, zoe);
        }
    }

    /** Starts the application as its main method does. With the port 0, any one that is free. */
    static ServletWebServerApplicationContext start(String... args) {
        return (ServletWebServerApplicationContext) SpringApplication.run(ClubApplication.class, args);
    }

    static HttpRequest.Builder request(ServletWebServerApplicationContext context) {
        int port = context.getWebServer().getPort();
        return HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/members/1"));
    }

    /** HTTP Basic: name:password in a header, written in Base64, which anybody can undo. */
    static HttpRequest.Builder as(String name, String password, ServletWebServerApplicationContext context) {
        String credentials = Base64.getEncoder().encodeToString((name + ":" + password).getBytes());
        return request(context).header("Authorization", "Basic " + credentials);
    }

    static HttpResponse<String> send(HttpRequest.Builder request) throws Exception {
        return HttpClient.newHttpClient().send(request.build(), HttpResponse.BodyHandlers.ofString());
    }
}

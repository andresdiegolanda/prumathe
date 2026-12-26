package club.lab51;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpRequest.BodyPublishers;
import java.net.http.HttpResponse.BodyHandlers;
import java.util.Base64;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.context.annotation.Import;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;
import org.springframework.security.core.userdetails.UserDetailsService;

class AuthorizeRequestsTest {

    /** An open address, and another one for whoever has signed in, with any role. */
    @Test
    @Order(1)
    void openOrSignedIn() throws Exception {
        try (var club = start(ClubApplication.class)) {
            assertEquals(200, ask(club, "nobody", "GET", "/bookings"));
            assertEquals(401, ask(club, "nobody", "GET", "/bookings/1"));
            assertEquals(200, ask(club, "ana", "GET", "/bookings/1"));
        }
    }

    /** The same request from four callers: not known, known without the role, and known with it. */
    @Test
    @Order(2)
    void byRole() throws Exception {
        try (var club = start(ClubApplication.class)) {
            assertEquals(401, ask(club, "nobody", "GET", "/members"));
            assertEquals(403, ask(club, "ana", "GET", "/members"));
            assertEquals(200, ask(club, "bruno", "GET", "/members"));
            assertEquals(200, ask(club, "carla", "GET", "/members"));
        }
    }

    /** One path, and a rule that is only for one of its verbs. */
    @Test
    @Order(3)
    void byVerb() throws Exception {
        try (var club = start(ClubApplication.class)) {
            assertEquals(201, ask(club, "ana", "POST", "/bookings"));
            assertEquals(200, ask(club, "ana", "GET", "/bookings/3"));
            assertEquals(403, ask(club, "ana", "DELETE", "/bookings/3"));
            assertEquals(204, ask(club, "carla", "DELETE", "/bookings/3"));
        }
    }

    /** The same rules, with the general one written first: the others are never reached. */
    @Test
    @Order(4)
    void generalFirst() throws Exception {
        try (var club = start(ClubWithoutRules.class, GeneralFirst.class)) {
            assertEquals(200, ask(club, "ana", "GET", "/members"));
            assertEquals(204, ask(club, "ana", "DELETE", "/bookings/2"));
            assertEquals(401, ask(club, "nobody", "GET", "/bookings"));
        }
    }

    /** With anyRequest() first, Spring Security sees the mistake and the application does not start. */
    @Test
    @Order(4)
    void anyRequestFirst() {
        var failure = assertThrows(BeanCreationException.class,
                () -> start(ClubWithoutRules.class, AnyRequestFirst.class));
        String cause = failure.getMostSpecificCause().getMessage();

        System.out.println("Did it start? no");
        System.out.println(cause);

        assertEquals("Can't configure mvcMatchers after anyRequest", cause);
    }

    /** The same path, written for each of the two matchers, and a request with a slash at the end. */
    @Test
    @Order(5)
    void trailingSlash() throws Exception {
        System.out.println("antMatchers(\"/members\")");
        try (var club = start(ClubWithoutRules.class, WithAntMatchers.class)) {
            assertEquals(403, ask(club, "ana", "GET", "/members"));
            assertEquals(200, ask(club, "ana", "GET", "/members/"));
        }
        System.out.println("mvcMatchers(\"/members\")");
        try (var club = start(ClubWithoutRules.class, WithMvcMatchers.class)) {
            assertEquals(403, ask(club, "ana", "GET", "/members"));
            assertEquals(403, ask(club, "ana", "GET", "/members/"));
        }
    }

    /** A role is an authority whose name starts with ROLE_. One method adds it, the other one does not. */
    @Test
    @Order(6)
    void rolePrefix() throws Exception {
        try (var club = start(ClubWithoutRules.class, RoleOrAuthority.class)) {
            var bruno = club.getBean(UserDetailsService.class).loadUserByUsername("bruno");
            System.out.println("bruno has " + bruno.getAuthorities());

            assertEquals("[ROLE_TREASURER]", bruno.getAuthorities().toString());
            assertEquals(200, ask(club, "bruno", "GET", "/members/1")); // hasRole("TREASURER")
            assertEquals(403, ask(club, "bruno", "GET", "/members/2")); // hasAuthority("TREASURER")
            assertEquals(200, ask(club, "bruno", "GET", "/members/3")); // hasAuthority("ROLE_TREASURER")
        }
    }

    // ------------------------------------------------------------ other rules for the same club

    /** The club with its controllers and its users, but without SecurityConfig: each experiment adds its rules. */
    @EnableAutoConfiguration
    @Import({MemberController.class, BookingController.class, ClubUsers.class})
    static class ClubWithoutRules {
    }

    static class GeneralFirst extends WebSecurityConfigurerAdapter {
        @Override
        protected void configure(HttpSecurity http) throws Exception {
            http.csrf().disable().httpBasic().and()
                .authorizeRequests()
                    .mvcMatchers("/**").authenticated()
                    .mvcMatchers(HttpMethod.GET, "/bookings").permitAll()
                    .mvcMatchers(HttpMethod.DELETE, "/bookings/**").hasRole("ADMIN")
                    .mvcMatchers("/members/**").hasAnyRole("TREASURER", "ADMIN");
        }
    }

    static class AnyRequestFirst extends WebSecurityConfigurerAdapter {
        @Override
        protected void configure(HttpSecurity http) throws Exception {
            http.csrf().disable().httpBasic().and()
                .authorizeRequests()
                    .anyRequest().authenticated()
                    .mvcMatchers("/members/**").hasAnyRole("TREASURER", "ADMIN");
        }
    }

    static class WithAntMatchers extends WebSecurityConfigurerAdapter {
        @Override
        protected void configure(HttpSecurity http) throws Exception {
            http.csrf().disable().httpBasic().and()
                .authorizeRequests()
                    .antMatchers("/members").hasAnyRole("TREASURER", "ADMIN")
                    .anyRequest().authenticated();
        }
    }

    static class WithMvcMatchers extends WebSecurityConfigurerAdapter {
        @Override
        protected void configure(HttpSecurity http) throws Exception {
            http.csrf().disable().httpBasic().and()
                .authorizeRequests()
                    .mvcMatchers("/members").hasAnyRole("TREASURER", "ADMIN")
                    .anyRequest().authenticated();
        }
    }

    static class RoleOrAuthority extends WebSecurityConfigurerAdapter {
        @Override
        protected void configure(HttpSecurity http) throws Exception {
            http.csrf().disable().httpBasic().and()
                .authorizeRequests()
                    .mvcMatchers("/members/1").hasRole("TREASURER")
                    .mvcMatchers("/members/2").hasAuthority("TREASURER")
                    .mvcMatchers("/members/3").hasAuthority("ROLE_TREASURER")
                    .anyRequest().authenticated();
        }
    }

    // ------------------------------------------------------------ how the experiments ask

    /** Starts the application with these classes, on any free port. */
    static ServletWebServerApplicationContext start(Class<?>... classes) {
        return (ServletWebServerApplicationContext) SpringApplication.run(classes, new String[] {"--server.port=0"});
    }

    /** Sends one request over HTTP, prints its status and returns it. nobody sends no credentials. */
    static int ask(ServletWebServerApplicationContext club, String user, String verb, String path) throws Exception {
        var request = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + club.getWebServer().getPort() + path));
        if (verb.equals("POST")) {
            request.header("Content-Type", "application/json")
                    .POST(BodyPublishers.ofString("{\"memberId\":1,\"court\":3}"));
        } else {
            request.method(verb, BodyPublishers.noBody());
        }
        if (!user.equals("nobody")) {
            String credentials = Base64.getEncoder().encodeToString((user + ":club").getBytes());
            request.header("Authorization", "Basic " + credentials);
        }
        int status = HttpClient.newHttpClient().send(request.build(), BodyHandlers.ofString()).statusCode();
        System.out.println(user + " " + verb + " " + path + ": " + status);
        return status;
    }
}

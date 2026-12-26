package club.lab49;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Base64;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.security.SecurityProperties;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.context.ApplicationListener;
import org.springframework.security.access.event.AuthorizationFailureEvent;
import org.springframework.security.authentication.event.AbstractAuthenticationFailureEvent;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.FilterChainProxy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

class SecurityBasicsTest {

    /** The only user of the application, said with properties. Without them, Boot makes up a password. */
    static final String[] ANA = {
        "--spring.security.user.name=ana",
        "--spring.security.user.password=club",
        "--spring.security.user.roles=MEMBER"
    };

    /** Nobody wrote a rule, and every address asks for credentials, even one that nobody answers. */
    @Test
    @Order(1)
    void withoutCredentials() throws Exception {
        try (var context = start(ANA)) {
            HttpResponse<String> member = get(context, "/members/1", null);
            HttpResponse<String> nothing = get(context, "/nothing", null);
            HttpResponse<String> nothingAsAna = get(context, "/nothing", "ana:club");
            String asksFor = member.headers().firstValue("WWW-Authenticate").orElse("none");

            System.out.println("/members/1, no credentials: " + member.statusCode());
            System.out.println("WWW-Authenticate: " + asksFor);
            System.out.println("/nothing, no credentials: " + nothing.statusCode());
            System.out.println("/nothing, as Ana: " + nothingAsAna.statusCode());

            assertEquals(401, member.statusCode());
            assertEquals("Basic realm=\"Realm\"", asksFor);
            assertEquals(401, nothing.statusCode());
            assertEquals(404, nothingAsAna.statusCode());
        }
    }

    /** With no user in the properties, Boot creates one, with another password in each startup. */
    @Test
    @Order(2)
    void generatedPassword() {
        SecurityProperties.User first;
        SecurityProperties.User second;
        try (var context = start()) {
            first = context.getBean(SecurityProperties.class).getUser();
        }
        try (var context = start()) {
            second = context.getBean(SecurityProperties.class).getUser();
        }
        boolean same = first.getPassword().equals(second.getPassword());

        System.out.println("User: " + first.getName());
        System.out.println("Did Boot make up its password? " + first.isPasswordGenerated());
        System.out.println("The same one in both startups? " + same);

        assertEquals("user", first.getName());
        assertTrue(first.isPasswordGenerated());
        assertNotEquals(first.getPassword(), second.getPassword());
    }

    /** The filters of Spring Security that a request goes through, in their order. */
    @Test
    @Order(4)
    void filterChain() {
        try (var context = start(ANA)) {
            var proxy = context.getBean("springSecurityFilterChain", FilterChainProxy.class);
            List<SecurityFilterChain> chains = proxy.getFilterChains();
            List<String> filters = chains.get(0).getFilters().stream()
                    .map(filter -> filter.getClass().getSimpleName())
                    .toList();

            System.out.println("Chains: " + chains.size());
            filters.forEach(System.out::println);

            assertEquals(1, chains.size());
            assertEquals(15, filters.size());
            assertEquals("BasicAuthenticationFilter", filters.get(8));
            assertEquals("FilterSecurityInterceptor", filters.get(14));
        }
    }

    /** Who called whom until a controller: the same classes that the debugger shows in the stack. */
    @Test
    @Order(5)
    void stackOfARequest() throws Exception {
        try (var context = start(StackController.class, ANA)) {
            HttpResponse<String> response = get(context, "/stack", "ana:club");
            List<String> wanted = List.of("DelegatingFilterProxy", "FilterChainProxy", "BasicAuthenticationFilter",
                    "FilterSecurityInterceptor", "DispatcherServlet", "StackController");
            List<String> found = List.of(response.body().split(",")).stream().filter(wanted::contains).toList();

            found.forEach(System.out::println);

            assertEquals(200, response.statusCode());
            assertEquals(wanted, found);
        }
    }

    /** Two requests that end in 401. The first filter to say no is not the same. */
    @Test
    @Order(6)
    void whoSaidNo() throws Exception {
        try (var context = start(ANA)) {
            // Spring Security publishes an event for each refusal, from the filter that refuses.
            List<String> refusals = new CopyOnWriteArrayList<>();
            context.addApplicationListener((ApplicationListener<AbstractAuthenticationFailureEvent>) event ->
                    refusals.add(currentFilter()));
            context.addApplicationListener((ApplicationListener<AuthorizationFailureEvent>) event ->
                    refusals.add(currentFilter()));

            int wrong = get(context, "/members/1", "ana:tennis").statusCode();
            String saidNoToWrong = refusals.get(0); // the server then asks for its error page, which is refused too
            refusals.clear();
            int nobody = get(context, "/members/1", null).statusCode();
            String saidNoToNobody = refusals.get(0);

            System.out.println("Wrong password: " + wrong + ", " + saidNoToWrong);
            System.out.println("No credentials: " + nobody + ", " + saidNoToNobody);

            assertEquals(401, wrong);
            assertEquals("BasicAuthenticationFilter", saidNoToWrong);
            assertEquals(401, nobody);
            assertEquals("FilterSecurityInterceptor", saidNoToNobody);
        }
    }

    /** The controller reads who is calling from the security context. The thread of the test has nobody. */
    @Test
    @Order(7)
    void whoAmI() throws Exception {
        try (var context = start(ANA)) {
            String body = get(context, "/me", "ana:club").body();
            var here = SecurityContextHolder.getContext().getAuthentication();

            System.out.println(body);
            System.out.println("In the thread of the test: " + here);

            assertEquals("{\"name\":\"ana\",\"authorities\":[\"ROLE_MEMBER\"]}", body);
            assertNull(here);
        }
    }

    /** Another user in the properties: the controller is the same, and it answers another name. */
    @Test
    @Order(7)
    void anotherUser() throws Exception {
        String[] bruno = {
            "--spring.security.user.name=bruno",
            "--spring.security.user.password=club",
            "--spring.security.user.roles=TREASURER"
        };
        try (var context = start(bruno)) {
            String body = get(context, "/me", "bruno:club").body();
            int ana = get(context, "/me", "ana:club").statusCode();

            System.out.println(body);
            System.out.println("Ana: " + ana);

            assertEquals("{\"name\":\"bruno\",\"authorities\":[\"ROLE_TREASURER\"]}", body);
            assertEquals(401, ana);
        }
    }

    /** Only for stackOfARequest: it answers with the classes that are in the stack, the outermost first. */
    @RequestMapping
    @ResponseBody
    static class StackController {

        @GetMapping("/stack")
        String stack() {
            List<String> classes = new ArrayList<>(classesInStack());
            Collections.reverse(classes);
            return String.join(",", classes);
        }
    }

    /** The classes that are in the middle of a call in this thread, the innermost first, each one once. */
    static List<String> classesInStack() {
        return Arrays.stream(new Throwable().getStackTrace())
                .map(call -> call.getClassName().replaceAll(".*[.$]", ""))
                .distinct()
                .toList();
    }

    /** The filter of Spring Security that is working in this thread: the innermost one. */
    static String currentFilter() {
        return classesInStack().stream()
                .filter(List.of("BasicAuthenticationFilter", "FilterSecurityInterceptor")::contains)
                .findFirst()
                .orElse("none");
    }

    static ServletWebServerApplicationContext start(String... args) {
        return start(ClubApplication.class, args);
    }

    /** Starts the application on any free port, with one more class if an experiment needs it. */
    static ServletWebServerApplicationContext start(Class<?> more, String... args) {
        var application = new SpringApplication(ClubApplication.class, more);
        application.setDefaultProperties(Map.of("server.port", "0"));
        return (ServletWebServerApplicationContext) application.run(args);
    }

    /** A GET over HTTP. The user is "name:password", or null to say nothing. */
    static HttpResponse<String> get(ServletWebServerApplicationContext context, String path, String user) throws Exception {
        var request = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + context.getWebServer().getPort() + path));
        if (user != null) {
            request.header("Authorization", "Basic " + Base64.getEncoder().encodeToString(user.getBytes()));
        }
        return HttpClient.newHttpClient().send(request.build(), HttpResponse.BodyHandlers.ofString());
    }
}

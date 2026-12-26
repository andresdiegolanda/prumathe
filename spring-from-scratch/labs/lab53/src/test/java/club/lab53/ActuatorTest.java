package club.lab53;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.lang.management.ManagementFactory;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.Arrays;
import java.util.List;
import java.util.TreeSet;
import javax.management.ObjectName;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.test.system.CapturedOutput;
import org.springframework.boot.test.system.OutputCaptureExtension;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;

@ExtendWith(OutputCaptureExtension.class)
class ActuatorTest {

    /** Looks for a file with another name, so application.properties is not read: Actuator as it comes. */
    static final String WITHOUT_THE_FILE = "--spring.config.name=no-such-file";

    static final String INCLUDE = "--management.endpoints.web.exposure.include=";
    static final String EXCLUDE = "--management.endpoints.web.exposure.exclude=";

    /** The starter, and not one property: what answers over HTTP. */
    @Test
    @Order(1)
    void untouched() throws Exception {
        try (var context = start(WITHOUT_THE_FILE)) {
            System.out.println("Listed in /actuator: " + listed(context));
            System.out.println("health: " + get(context, "/actuator/health").statusCode());
            System.out.println("info: " + get(context, "/actuator/info").statusCode());
            System.out.println("beans: " + get(context, "/actuator/beans").statusCode());
            System.out.println("Is there a beansEndpoint in the container? " + context.containsBean("beansEndpoint"));

            assertEquals(List.of("health"), listed(context));
            assertEquals(200, get(context, "/actuator/health").statusCode());
            assertEquals(404, get(context, "/actuator/info").statusCode());
            assertEquals(404, get(context, "/actuator/beans").statusCode());
            assertFalse(context.containsBean("beansEndpoint"));
        }
    }

    /** Everything, except two. And one that is missing even so. */
    @Test
    @Order(3)
    void allButTwo() throws Exception {
        try (var context = start(INCLUDE + "*", EXCLUDE + "env,beans")) {
            List<String> listed = listed(context);

            System.out.println("How many? " + listed.size());
            for (String id : List.of("mappings", "threaddump", "env", "beans", "shutdown")) {
                System.out.println(id + ": " + listed.contains(id));
            }

            assertEquals(11, listed.size());
            assertTrue(listed.containsAll(List.of("mappings", "threaddump")));
            assertFalse(listed.contains("env"));
            assertFalse(listed.contains("beans"));
            assertFalse(listed.contains("shutdown"));
        }
    }

    /** The same, with shutdown enabled. It is only listed: nobody calls it. */
    @Test
    @Order(3)
    void shutdownEnabled() throws Exception {
        try (var context = start(INCLUDE + "*", EXCLUDE + "env,beans", "--management.endpoint.shutdown.enabled=true")) {
            List<String> listed = listed(context);

            System.out.println("How many? " + listed.size());
            System.out.println("shutdown: " + listed.contains("shutdown"));

            assertEquals(12, listed.size());
            assertTrue(listed.contains("shutdown"));
        }
    }

    /** Three questions about the inside, each one to its endpoint. */
    @Test
    @Order(4)
    void lookInside() throws Exception {
        try (var context = start()) {
            JsonNode bean = json(context, "/actuator/beans").findValue("memberController");
            JsonNode matched = json(context, "/actuator/conditions").findValue("positiveMatches")
                    .get("DispatcherServletAutoConfiguration");
            String handler = "none";
            for (JsonNode mapping : json(context, "/actuator/mappings").findValue("dispatcherServlet")) {
                if (mapping.get("predicate").asText().startsWith("{GET [/members/{id}]")) {
                    handler = mapping.get("handler").asText();
                }
            }

            System.out.println("beans: memberController, " + bean.get("scope").asText() + ", " + bean.get("type").asText());
            System.out.println("conditions: " + matched.get(0).get("message").asText());
            System.out.println("mappings: GET /members/{id} -> " + handler);

            assertEquals("singleton", bean.get("scope").asText());
            assertEquals("club.lab53.MemberController", bean.get("type").asText());
            assertEquals("@ConditionalOnClass found required class 'org.springframework.web.servlet.DispatcherServlet'",
                    matched.get(0).get("message").asText());
            assertEquals("club.lab53.MemberController#byId(int)", handler);
        }
    }

    /** The two properties have the same value. The endpoint env looks at their names. */
    @Test
    @Order(5)
    void twoSecrets() throws Exception {
        try (var context = start()) {
            String password = json(context, "/actuator/env/club.door-password").get("property").get("value").asText();
            String code = json(context, "/actuator/env/club.door-code").get("property").get("value").asText();

            System.out.println("club.door-password: " + password);
            System.out.println("club.door-code: " + code);

            assertEquals("******", password);
            assertEquals("1234", code);
        }
    }

    /** A POST changes the level of a logger while the application runs. */
    @Test
    @Order(6)
    void changeLogLevel(CapturedOutput output) throws Exception {
        String logger = "/actuator/loggers/club.lab53";
        try (var context = start()) {
            System.out.println("Level: " + json(context, logger).get("effectiveLevel").asText());
            get(context, "/members/1");
            assertFalse(output.getOut().contains("found Ana"));

            int status = post(context, logger, "{\"configuredLevel\":\"DEBUG\"}").statusCode();
            System.out.println("POST: " + status);
            System.out.println("Level: " + json(context, logger).get("effectiveLevel").asText());
            get(context, "/members/1");

            assertEquals(204, status);
            assertEquals("DEBUG", json(context, logger).get("effectiveLevel").asText());
            assertTrue(output.getOut().contains("DEBUG MemberController: found Ana"));
        }
        try (var context = start()) {
            String level = json(context, logger).get("effectiveLevel").asText();
            System.out.println("Started again: " + level);

            assertEquals("WARN", level);
        }
    }

    /** JMX is the other way in, with its own list. Here it is switched on, and nothing else is said. */
    @Test
    @Order(7)
    void overJmx() throws Exception {
        try (var context = start(WITHOUT_THE_FILE, "--spring.jmx.enabled=true")) {
            var overJmx = new TreeSet<String>();
            for (ObjectName name : ManagementFactory.getPlatformMBeanServer()
                    .queryNames(new ObjectName("org.springframework.boot:type=Endpoint,*"), null)) {
                overJmx.add(name.getKeyProperty("name"));
            }

            System.out.println("Over HTTP: " + listed(context));
            System.out.println("Over JMX: " + overJmx);

            assertEquals(List.of("health"), listed(context));
            assertEquals(List.of("Beans", "Caches", "Conditions", "Configprops", "Env", "Health", "Info", "Loggers",
                    "Mappings", "Metrics", "Scheduledtasks", "Threaddump"), List.copyOf(overJmx));
        }
    }

    /** Starts the application on a free port, without the banner. */
    static ServletWebServerApplicationContext start(String... args) {
        String[] all = Arrays.copyOf(args, args.length + 2);
        all[args.length] = "--server.port=0";
        all[args.length + 1] = "--spring.main.banner-mode=off";
        return (ServletWebServerApplicationContext) SpringApplication.run(ClubApplication.class, all);
    }

    /** The endpoints with a link in /actuator. Links to a part of one, such as health-path, are left out. */
    static List<String> listed(ServletWebServerApplicationContext context) throws Exception {
        var ids = new TreeSet<String>();
        json(context, "/actuator").get("_links").fieldNames().forEachRemaining(ids::add);
        ids.removeIf(id -> id.equals("self") || id.contains("-"));
        return List.copyOf(ids);
    }

    static JsonNode json(ServletWebServerApplicationContext context, String path) throws Exception {
        return new ObjectMapper().readTree(get(context, path).body());
    }

    static HttpResponse<String> get(ServletWebServerApplicationContext context, String path) throws Exception {
        return send(request(context, path).build());
    }

    static HttpResponse<String> post(ServletWebServerApplicationContext context, String path, String body) throws Exception {
        return send(request(context, path).header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(body)).build());
    }

    static HttpRequest.Builder request(ServletWebServerApplicationContext context, String path) {
        return HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + context.getWebServer().getPort() + path));
    }

    static HttpResponse<String> send(HttpRequest request) throws Exception {
        return HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString());
    }
}

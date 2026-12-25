package club.lab39;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.net.Socket;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.context.ConfigurableApplicationContext;

class WebApplicationTest {

    /** The server starts with the application, inside this process, and stops with it. */
    @Test
    @Order(1)
    void startsServer() {
        int port;
        try (var context = start("--server.port=0")) { // 0: any port that is free
            port = context.getWebServer().getPort();
            String server = context.getWebServer().getClass().getSimpleName();

            System.out.println("Server: " + server);
            System.out.println("Is it listening? " + isListening(port));

            assertEquals("TomcatWebServer", server);
            assertTrue(isListening(port));
        }
        System.out.println("And with the context closed? " + isListening(port));

        assertFalse(isListening(port));
    }

    /** Three pieces that the club did not declare, and the auto-configuration that declared each one. */
    @Test
    @Order(2)
    void whoDeclaredIt() {
        try (var context = start("--server.port=0")) {
            String server = declaredBy(context, "tomcatServletWebServerFactory");
            String servlet = declaredBy(context, "dispatcherServlet");
            String json = declaredBy(context, "mappingJackson2HttpMessageConverter");

            System.out.println("tomcatServletWebServerFactory: " + server);
            System.out.println("dispatcherServlet: " + servlet);
            System.out.println("mappingJackson2HttpMessageConverter: " + json);

            assertEquals("ServletWebServerFactoryConfiguration", server);
            assertEquals("DispatcherServletAutoConfiguration", servlet);
            assertEquals("JacksonHttpMessageConvertersConfiguration", json);
        }
    }

    /** A real request over HTTP: the object that the club returns arrives as JSON. */
    @Test
    @Order(3)
    void firstRequest() throws Exception {
        try (var context = start("--server.port=0")) {
            HttpResponse<String> response = get(context.getWebServer().getPort(), "/members/1");
            String type = response.headers().firstValue("Content-Type").orElse("none");

            System.out.println("Status: " + response.statusCode());
            System.out.println("Content-Type: " + type);
            System.out.println("Body: " + response.body());

            assertEquals(200, response.statusCode());
            assertEquals("application/json", type);
            assertEquals("{\"id\":1,\"name\":\"Ana\"}", response.body());
        }
    }

    /** The port comes from server.port, in application.properties. */
    @Test
    @Order(4)
    void portFromFile() {
        try (var context = start()) {
            System.out.println("Port: " + context.getWebServer().getPort());

            assertEquals(18139, context.getWebServer().getPort());
        }
    }

    /** Another value for the same property, and the server listens somewhere else. */
    @Test
    @Order(4)
    void anotherPort() {
        try (var context = start("--server.port=18140")) {
            System.out.println("Port: " + context.getWebServer().getPort());

            assertEquals(18140, context.getWebServer().getPort());
        }
    }

    /** The same application, asked not to be a web one: the beans are there, the server is not. */
    @Test
    @Order(6)
    void withoutServer() {
        try (var context = SpringApplication.run(ClubApplication.class, "--spring.main.web-application-type=none")) {
            boolean server = context instanceof ServletWebServerApplicationContext;
            boolean servlet = context.containsBean("dispatcherServlet");
            boolean controller = context.containsBean("memberController");

            System.out.println("Is there a server? " + server);
            System.out.println("Is there a dispatcherServlet? " + servlet);
            System.out.println("Is there a memberController? " + controller);

            assertFalse(server);
            assertFalse(servlet);
            assertTrue(controller);
        }
    }

    /** Starts the application as its main method does. Its context is the one that carries a server. */
    static ServletWebServerApplicationContext start(String... args) {
        return (ServletWebServerApplicationContext) SpringApplication.run(ClubApplication.class, args);
    }

    /** The configuration class whose @Bean method declared this bean. */
    static String declaredBy(ConfigurableApplicationContext context, String bean) {
        String factory = context.getBeanFactory().getBeanDefinition(bean).getFactoryBeanName();
        return factory.substring(factory.lastIndexOf('.') + 1).replaceAll("\\$.*", "");
    }

    static boolean isListening(int port) {
        try (Socket connection = new Socket("127.0.0.1", port)) {
            return connection.isConnected();
        } catch (IOException refused) {
            return false;
        }
    }

    static HttpResponse<String> get(int port, String path) throws Exception {
        HttpRequest request = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + path)).build();
        return HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString());
    }
}

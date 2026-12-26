package club.lab40;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.List;
import java.util.Set;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.web.servlet.DispatcherServletRegistrationBean;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.web.servlet.DispatcherServlet;
import org.springframework.web.servlet.HandlerExecutionChain;
import org.springframework.web.servlet.HandlerMapping;
import org.springframework.web.servlet.mvc.method.annotation.RequestMappingHandlerAdapter;
import org.springframework.web.servlet.mvc.method.annotation.RequestMappingHandlerMapping;

class RequestPathTest {

    /** Before any request: one servlet for every address, and the list of who serves each one. */
    @Test
    @Order(1)
    void listAtStartup() {
        try (var context = start()) {
            var servlet = context.getBean(DispatcherServletRegistrationBean.class);
            List<String> list = addressesOfTheClub(context);

            System.out.println("DispatcherServlet takes: " + servlet.getUrlMappings());
            list.forEach(System.out::println);

            assertEquals(Set.of("/"), Set.copyOf(servlet.getUrlMappings()));
            assertEquals(List.of("GET /greeting -> greeting()", "GET /members -> all()", "GET /members/1 -> first()"), list);
        }
    }

    /** Who is waiting while the method of the controller runs, from the server inwards. */
    @Test
    @Order(2)
    void whoIsWaiting() throws Exception {
        try (var context = start()) {
            get(context, "/members/1", "application/json");
            List<String> stack = context.getBean(CallLog.class).stack();

            List<String> path = List.of("CoyoteAdapter", "DispatcherServlet", "RequestMappingHandlerAdapter", "MemberController");
            path.stream().filter(stack::contains).forEach(System.out::println);
            boolean mapping = stack.stream().anyMatch(name -> name.contains("HandlerMapping"));
            boolean converter = stack.stream().anyMatch(name -> name.contains("MessageConverter"));
            System.out.println("Is a HandlerMapping there? " + mapping);
            System.out.println("Is a message converter there? " + converter);

            // The stack has the last one called first, so each one is nearer its end than the next.
            for (int i = 0; i < path.size() - 1; i++) {
                assertTrue(stack.indexOf(path.get(i)) > stack.indexOf(path.get(i + 1)));
            }
            assertTrue(stack.contains("MemberController"));
            assertTrue(stack.contains("ApplicationFilterChain")); // the filters, between the server and the servlet
            assertFalse(mapping);
            assertFalse(converter);
        }
    }

    /** A Member and a String: another converter writes each one, and Content-Type says the format. */
    @Test
    @Order(3)
    void twoConverters() throws Exception {
        try (var context = start()) {
            HttpResponse<String> member = get(context, "/members/1", "*/*"); // any format will do
            HttpResponse<String> greeting = get(context, "/greeting", "*/*");

            System.out.println("Member: " + contentType(member) + " | " + member.body());
            System.out.println("Written by: " + converterFor(context, Member.class));
            System.out.println("String: " + contentType(greeting) + " | " + greeting.body());
            System.out.println("Written by: " + converterFor(context, String.class));

            assertEquals("application/json", contentType(member));
            assertEquals("{\"id\":1,\"name\":\"Ana\"}", member.body());
            assertEquals("MappingJackson2HttpMessageConverter", converterFor(context, Member.class));
            assertEquals("text/plain;charset=UTF-8", contentType(greeting));
            assertEquals("Hello, Ana", greeting.body());
            assertEquals("StringHttpMessageConverter", converterFor(context, String.class));
        }
    }

    /** The address is on the list, but nobody can write a Member as XML. */
    @Test
    @Order(4)
    void formatThatIsNotThere() throws Exception {
        try (var context = start()) {
            HttpResponse<String> response = get(context, "/members/1", "application/xml");
            boolean ran = context.getBean(CallLog.class).controllerRan();

            System.out.println("Status: " + response.statusCode());
            System.out.println("Did the controller run? " + ran);
            System.out.println("Characters in the body: " + response.body().length());

            assertEquals(406, response.statusCode());
            assertTrue(ran);
            assertEquals("", response.body());
        }
    }

    /** With produces, the list knows the format too: the same refusal, before calling the method. */
    @Test
    @Order(4)
    void refusedByTheList() throws Exception {
        try (var context = start()) {
            HttpResponse<String> response = get(context, "/members", "application/xml");
            boolean ran = context.getBean(CallLog.class).controllerRan();

            System.out.println("Status: " + response.statusCode());
            System.out.println("Did the controller run? " + ran);

            assertEquals(406, response.statusCode());
            assertFalse(ran);
        }
    }

    /** An address that no controller serves. */
    @Test
    @Order(5)
    void addressNobodyServes() throws Exception {
        try (var context = start()) {
            HttpResponse<String> response = get(context, "/nothing", "application/json");
            boolean ran = context.getBean(CallLog.class).controllerRan();
            String handler = handlerFor(context, "/nothing");

            System.out.println("Status: " + response.statusCode());
            System.out.println("Did the controller run? " + ran);
            System.out.println("Who took it? " + handler);

            assertEquals(404, response.statusCode());
            assertFalse(ran);
            assertEquals("ResourceHttpRequestHandler", handler);
        }
    }

    /** Starts the application as its main method does, on any port that is free. */
    static ServletWebServerApplicationContext start() {
        return (ServletWebServerApplicationContext) SpringApplication.run(ClubApplication.class, "--server.port=0");
    }

    /** A request over HTTP that says, in Accept, which format it wants. */
    static HttpResponse<String> get(ServletWebServerApplicationContext context, String path, String accept) throws Exception {
        URI uri = URI.create("http://127.0.0.1:" + context.getWebServer().getPort() + path);
        HttpRequest request = HttpRequest.newBuilder(uri).header("Accept", accept).build();
        return HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString());
    }

    static String contentType(HttpResponse<String> response) {
        return response.headers().firstValue("Content-Type").orElse("none");
    }

    /** The list of the HandlerMapping, without the lines that are not of the club. */
    static List<String> addressesOfTheClub(ServletWebServerApplicationContext context) {
        var mapping = context.getBean(RequestMappingHandlerMapping.class);
        return mapping.getHandlerMethods().entrySet().stream()
                .filter(line -> line.getValue().getBeanType() == MemberController.class)
                .map(line -> line.getKey().getMethodsCondition().getMethods().iterator().next()
                        + " " + line.getKey().getPatternValues().iterator().next()
                        + " -> " + line.getValue().getMethod().getName() + "()")
                .sorted()
                .toList();
    }

    /** The first converter that says that it can write an object of this class. */
    static String converterFor(ServletWebServerApplicationContext context, Class<?> type) {
        return context.getBean(RequestMappingHandlerAdapter.class).getMessageConverters().stream()
                .filter(converter -> converter.canWrite(type, (MediaType) null))
                .findFirst().orElseThrow().getClass().getSimpleName();
    }

    /** Asks each HandlerMapping of the servlet, in its order, who handles this address. */
    static String handlerFor(ServletWebServerApplicationContext context, String path) throws Exception {
        for (HandlerMapping mapping : context.getBean(DispatcherServlet.class).getHandlerMappings()) {
            HandlerExecutionChain chain = mapping.getHandler(new MockHttpServletRequest("GET", path));
            if (chain != null) {
                return chain.getHandler().getClass().getSimpleName();
            }
        }
        return "nobody";
    }
}

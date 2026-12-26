package club.lab44;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;
import java.util.Set;
import org.apache.catalina.Context;
import org.apache.catalina.startup.Tomcat;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.slf4j.bridge.SLF4JBridgeHandler;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.test.context.FilteredClassLoader;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.core.io.DefaultResourceLoader;
import org.springframework.web.SpringServletContainerInitializer;
import org.springframework.web.context.support.WebApplicationContextUtils;

class PackageAndDeployTest {

    static final String ANA = "{\"id\":1,\"name\":\"Ana\"}";

    @TempDir
    Path folder;

    /** The jar that Maven makes without the plugin of Boot, run in two ways. */
    @Test
    @Order(2)
    void plainJar() throws Exception {
        var archives = new Archives(folder);

        String noMain = Archives.lineWith(archives.run(archives.plainJar(null)), "manifest");
        System.out.println("As Maven makes it: " + noMain);

        String noLibraries = Archives.lineWith(archives.run(archives.plainJar("club.lab44.ClubApplication")), "Caused by");
        System.out.println("With a Main-Class: " + noLibraries);

        assertEquals("no main manifest attribute, in club.jar", noMain);
        assertEquals("Caused by: java.lang.NoClassDefFoundError: "
                + "org/springframework/boot/web/servlet/support/SpringBootServletInitializer", noLibraries);
    }

    /** A war packaged as the plugin does: where each library goes, and that java -jar runs it too. */
    @Test
    @Order(4)
    void warRunsAlone() throws Exception {
        var archives = new Archives(folder);
        Path war = archives.war();
        String mvc = Archives.folderOf(war, "spring-webmvc");
        String tomcat = Archives.folderOf(war, "tomcat-embed-core");
        String mainClass = Archives.inManifest(war, "Main-Class");

        System.out.println("spring-webmvc: " + mvc);
        System.out.println("tomcat-embed-core: " + tomcat);
        System.out.println("Main-Class: " + mainClass);

        assertEquals("WEB-INF/lib/", mvc);
        assertEquals("WEB-INF/lib-provided/", tomcat);
        assertEquals("org.springframework.boot.loader.WarLauncher", mainClass);

        Process application = archives.run(war);
        try {
            String started = Archives.lineWith(application, "Tomcat started on port(s): ");
            String body = get(Integer.parseInt(started.replaceAll(".*port\\(s\\): (\\d+).*", "$1")), "/members/1");

            System.out.println("java -jar club.war answers " + body);

            assertEquals(ANA, body);
        } finally {
            application.destroy();
            application.waitFor();
        }
    }

    /** A server that was already running receives the application. Nobody calls its main. */
    @Test
    @Order(5)
    void installedServer() throws Exception {
        Tomcat server = new Tomcat(); // the server that somebody installed: it is not the one of Boot
        server.setBaseDir(folder.toString());
        server.setPort(0);
        server.getConnector();
        server.getHost().setAutoDeploy(false);
        Context place = server.addContext("/club", folder.toString());
        // When it opens a war, a server looks for these classes and gives them to Spring.
        place.addServletContainerInitializer(new SpringServletContainerInitializer(), Set.of(ClubApplication.class));
        server.start();
        try {
            var context = (ServletWebServerApplicationContext)
                    WebApplicationContextUtils.getRequiredWebApplicationContext(place.getServletContext());
            String body = get(server.getConnector().getLocalPort(), "/club/members/1");

            System.out.println("Did Boot create a server? " + (context.getWebServer() != null));
            System.out.println("/club/members/1 answers " + body);

            assertNull(context.getWebServer());
            assertEquals(ANA, body);
        } finally {
            server.stop();
            server.destroy();
        }
    }

    /** The same classes with three embedded servers. A server that is hidden is as if pom.xml did not bring it. */
    @Test
    @Order(6)
    void threeServers() throws Exception {
        assertEquals("TomcatWebServer", serverWithout("no.package"));
        assertEquals("JettyWebServer", serverWithout("org.apache.catalina"));
        assertEquals("UndertowServletWebServer", serverWithout("org.apache.catalina", "org.eclipse.jetty"));
    }

    static String serverWithout(String... hiddenPackages) throws Exception {
        var application = new SpringApplicationBuilder(ClubApplication.class)
                .resourceLoader(new DefaultResourceLoader(new FilteredClassLoader(hiddenPackages)));
        try (var context = (ServletWebServerApplicationContext) application.run("--server.port=0")) {
            String server = context.getWebServer().getClass().getSimpleName();
            String body = get(context.getWebServer().getPort(), "/members/1");

            System.out.println(server + " answers " + body);

            assertEquals(ANA, body);
            return server;
        }
    }

    static String get(int port, String path) throws Exception {
        HttpRequest request = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + path)).build();
        return HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString()).body();
    }

    // Tomcat writes with the logging of Java: this sends it to the one of the lab, which is quiet.
    static {
        SLF4JBridgeHandler.removeHandlersForRootLogger();
        SLF4JBridgeHandler.install();
    }
}

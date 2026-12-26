package club.lab46;

import java.io.IOException;
import java.net.Socket;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.context.ApplicationContext;

/** What every experiment looks at in its context: three beans, and whether a server listens. */
record WebParts(boolean servlet, boolean controller, boolean client, boolean server) {

    static WebParts of(ApplicationContext context) {
        return new WebParts(
                context.containsBean("dispatcherServlet"),
                context.containsBean("bookingController"),
                context.getBeanNamesForType(TestRestTemplate.class).length > 0,
                isListening(port(context)));
    }

    void print() {
        System.out.println("Is there a dispatcherServlet? " + servlet);
        System.out.println("Is there a bookingController? " + controller);
        System.out.println("Is there a TestRestTemplate? " + client);
        System.out.println("Is a server listening? " + server);
    }

    /** The port that a server of this context opened or, if there is none, the one in the file. */
    private static int port(ApplicationContext context) {
        return context.getEnvironment().getProperty("local.server.port", Integer.class, 18110);
    }

    static boolean isListening(int port) {
        try (Socket connection = new Socket("127.0.0.1", port)) {
            return connection.isConnected();
        } catch (IOException refused) {
            return false;
        }
    }
}

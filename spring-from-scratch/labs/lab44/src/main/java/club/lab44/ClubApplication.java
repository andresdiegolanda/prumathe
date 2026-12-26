package club.lab44;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;

/** The application, with two doors. Only one is used each time. */
@SpringBootApplication
public class ClubApplication extends SpringBootServletInitializer {

    /** The door of java -jar: the application starts, and brings its server. */
    public static void main(String[] args) {
        SpringApplication.run(ClubApplication.class, args);
    }

    /** The door of a server that is already running: it opens the war and asks what to start. */
    @Override
    protected SpringApplicationBuilder configure(SpringApplicationBuilder application) {
        return application.sources(ClubApplication.class);
    }
}

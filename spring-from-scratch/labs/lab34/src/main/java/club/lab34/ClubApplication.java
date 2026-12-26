package club.lab34;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

/** Nothing here names a file: Boot looks for application.properties on its own. */
@SpringBootApplication
@EnableConfigurationProperties(FeeProperties.class)
public class ClubApplication {

    public static void main(String[] args) {
        SpringApplication.run(ClubApplication.class, args);
    }
}

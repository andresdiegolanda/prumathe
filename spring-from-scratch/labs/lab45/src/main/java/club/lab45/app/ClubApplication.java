package club.lab45.app;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/** The main class, in the package above the others. */
@SpringBootApplication
public class ClubApplication {

    public static void main(String[] args) {
        SpringApplication application = new SpringApplication(ClubApplication.class);
        application.setAdditionalProfiles("summer"); // written here, and nowhere else
        application.run(args);
    }
}

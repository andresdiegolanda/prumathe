package club.lab43.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.web.client.RestTemplate;

/** Another application: it has no bookings, so it asks the server for them over HTTP. */
@SpringBootApplication
public class ClientApplication {

    /** Boot gives the builder; the RestTemplate is yours to declare. */
    @Bean
    RestTemplate restTemplate(RestTemplateBuilder builder, @Value("${club.url}") String url) {
        return builder.rootUri(url).build(); // from here on, an address that starts with / is of that server
    }

    public static void main(String[] args) {
        SpringApplication.run(ClientApplication.class, args);
    }
}

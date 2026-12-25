package club.lab16;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Three beans. The first two ask for the third one. */
@Configuration
public class ClubConfig {

    @Bean
    public BookingService bookingService(CourtList courts) {
        return new BookingService(courts);
    }

    @Bean
    public CourtLoader courtLoader(CourtList courts) {
        return new CourtLoader(courts);
    }

    @Bean
    public CourtList courtList() {
        return new CourtList();
    }
}

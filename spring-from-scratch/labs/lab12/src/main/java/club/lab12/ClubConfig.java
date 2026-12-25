package club.lab12;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ClubConfig {

    @Bean
    BookingRepository bookingRepository() {
        return new BookingRepository();
    }

    @Bean
    BookingBoard bookingBoard() {
        return new BookingBoard();
    }
}

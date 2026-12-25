package club.lab04;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;

/** The bookings of the courts. They need the members too, so this class imports the same storage. */
@Configuration
@Import(StorageConfig.class)
public class BookingConfig {

    @Bean
    public BookingService bookingService(MemberRepository repository) {
        return new BookingService(repository);
    }
}

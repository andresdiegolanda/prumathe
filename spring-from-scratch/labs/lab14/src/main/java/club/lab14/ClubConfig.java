package club.lab14;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Two beans. There is no post processor here: each experiment adds its own. */
@Configuration
public class ClubConfig {

    @Bean(initMethod = "open")
    public FeeService feeService() {
        return new ClubFeeService();
    }

    @Bean
    public BookingDesk bookingDesk() {
        return new BookingDesk();
    }
}

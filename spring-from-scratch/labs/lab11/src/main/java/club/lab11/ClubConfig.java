package club.lab11;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Two beans of the same type, and nothing that says which one is preferred. */
@Configuration
public class ClubConfig {

    @Bean
    public PaymentChannel cardChannel() {
        return new CardChannel();
    }

    @Bean
    public PaymentChannel cashChannel() {
        return new CashChannel();
    }
}

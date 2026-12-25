package club.lab11;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

/** The same two beans. The card is the preferred one. */
@Configuration
public class PrimaryConfig {

    @Bean
    @Primary
    public PaymentChannel cardChannel() {
        return new CardChannel();
    }

    @Bean
    public PaymentChannel cashChannel() {
        return new CashChannel();
    }
}

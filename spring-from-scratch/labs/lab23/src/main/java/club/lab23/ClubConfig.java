package club.lab23;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.context.annotation.PropertySource;

/** The configuration of the application. No test of this lab changes it. */
@Configuration
@PropertySource("classpath:club.properties")
public class ClubConfig {

    @Bean
    @Profile("dev")
    public PaymentGateway practiceGateway() {
        return new PracticeGateway();
    }

    @Bean
    @Profile("prod")
    public PaymentGateway cardGateway() {
        return new CardGateway();
    }

    @Bean
    public FeeService feeService(
            PaymentGateway gateway,
            @Value("${fee.amount}") int amount,
            @Value("${fee.currency}") String currency) {
        return new FeeService(gateway, amount, currency);
    }
}

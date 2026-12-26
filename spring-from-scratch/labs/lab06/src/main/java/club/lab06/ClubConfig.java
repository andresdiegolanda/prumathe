package club.lab06;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

/** The recipe of feeService names two keys. The values come from outside, or from the default after the colon. */
@Configuration
@PropertySource("classpath:club.properties")
public class ClubConfig {

    @Bean
    public FeeService feeService(
            @Value("${fee.amount}") int amount,
            @Value("${fee.currency:EUR}") String currency) {
        return new FeeService(amount, currency);
    }
}

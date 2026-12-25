package club.lab08;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

/** The recipe. The other classes ask for their values with @Value. */
@Configuration
@PropertySource("classpath:club.properties")
public class ClubConfig {

    @Bean
    public FeeTable feeTable() {
        return new FeeTable();
    }

    @Bean
    public YearlyFee yearlyFee() {
        return new YearlyFee();
    }

    @Bean
    public FeeNotice feeNotice() {
        return new FeeNotice();
    }

    @Bean
    public Season season() {
        return new Season();
    }

    @Bean
    public Courts courts() {
        return new Courts();
    }
}

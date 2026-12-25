package club.lab15;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Three beans of the club. The post processor puts a proxy in front of two of them. */
@Configuration
public class ClubConfig {

    @Bean
    public static ProxyingPostProcessor proxyingPostProcessor() {
        return new ProxyingPostProcessor(false, "feeService", "bookingDesk");
    }

    @Bean
    public FeeService feeService() {
        return new ClubFeeService();
    }

    @Bean
    public BookingDesk bookingDesk() {
        return new BookingDesk("court 1");
    }

    @Bean
    public FeeCollector feeCollector(FeeService fees) {
        return new FeeCollector(fees);
    }
}

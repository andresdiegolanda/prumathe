package club.lab19;

import club.lab19.bookings.BookingService;
import club.lab19.fees.FeeService;
import club.lab19.fees.report.FeeReport;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

/** Three beans, each one in its own package. */
@Configuration
@EnableAspectJAutoProxy
public class ClubConfig {

    @Bean
    public FeeService feeService() {
        return new FeeService();
    }

    @Bean
    public FeeReport feeReport() {
        return new FeeReport();
    }

    @Bean
    public BookingService bookingService() {
        return new BookingService();
    }
}

package club.lab05;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Scope;

/** Two definitions: one price list for everybody, and a new form each time somebody asks. */
@Configuration
public class ClubConfig {

    @Bean
    public PriceList priceList() {
        System.out.println("priceList() runs");
        return new PriceList();
    }

    @Bean
    @Scope("prototype")
    public BookingForm bookingForm() {
        System.out.println("bookingForm() runs");
        return new BookingForm();
    }
}

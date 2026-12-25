package club.lab05;

import org.springframework.beans.factory.ObjectProvider;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;

/** The two desks. Neither says a scope, so there is one of each. */
@Configuration
@Import(ClubConfig.class)
public class DeskConfig {

    @Bean
    public BookingDesk bookingDesk(BookingForm form) {
        return new BookingDesk(form);
    }

    @Bean
    public AskingDesk askingDesk(ObjectProvider<BookingForm> forms) {
        return new AskingDesk(forms);
    }
}

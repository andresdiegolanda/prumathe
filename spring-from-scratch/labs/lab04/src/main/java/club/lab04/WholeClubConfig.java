package club.lab04;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;

/** Declares no bean: it only joins the other classes. Both of them import StorageConfig. */
@Configuration
@Import({ClubConfig.class, BookingConfig.class})
public class WholeClubConfig {
}

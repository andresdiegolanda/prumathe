package club.lab22;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** The configuration of the club: two fees, which add up to 50. */
@Configuration
class ClubConfig {

    @Bean
    ContextCounter contextCounter() {
        return new ContextCounter();
    }

    @Bean
    FeeBook feeBook() {
        return new FeeBook(new Fee("Ana", 30), new Fee("Bruno", 20));
    }

    @Bean
    FeeReport feeReport(FeeBook book) {
        return new FeeReport(book);
    }
}

package club.lab22;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Another configuration, only for tests: the same beans, with one fee of 10. */
@Configuration
class ZoeConfig {

    @Bean
    ContextCounter contextCounter() {
        return new ContextCounter();
    }

    @Bean
    FeeBook feeBook() {
        return new FeeBook(new Fee("Zoe", 10));
    }

    @Bean
    FeeReport feeReport(FeeBook book) {
        return new FeeReport(book);
    }
}

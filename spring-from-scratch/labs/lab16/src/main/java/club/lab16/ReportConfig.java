package club.lab16;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Lazy;

/** A bean that waits until somebody asks for it. */
@Configuration
public class ReportConfig {

    @Bean
    @Lazy
    public YearReport yearReport() {
        return new YearReport();
    }
}

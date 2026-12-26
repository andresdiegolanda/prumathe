package club.lab20;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

/** The service, and no aspect: each experiment adds to the context the one that it needs. */
@Configuration
@EnableAspectJAutoProxy
public class ClubConfig {

    @Bean
    public FeeService feeService() {
        return new FeeService();
    }
}

package club.lab35.receipts;

import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** It is well written, but nobody wrote its name in META-INF/spring.factories. */
@Configuration(proxyBeanMethods = false)
public class LockerAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean
    public Locker locker() {
        return new Locker(7);
    }
}

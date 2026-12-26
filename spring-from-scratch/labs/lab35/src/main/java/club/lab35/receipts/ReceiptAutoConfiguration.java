package club.lab35.receipts;

import org.springframework.boot.autoconfigure.condition.ConditionalOnMissingBean;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** It is in META-INF/spring.factories, so Boot evaluates it in every application that has this library. */
@Configuration(proxyBeanMethods = false)
@ConditionalOnProperty(name = "club.receipts.enabled", matchIfMissing = true)
public class ReceiptAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean
    public ReceiptPrinter receiptPrinter() {
        return new ReceiptPrinter("Thank you.");
    }
}

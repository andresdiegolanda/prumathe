package club.lab14;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

/** Declares a BeanFactoryPostProcessor with a method that is not static. */
@Configuration
@PropertySource("classpath:club.properties")
public class ListerConfig {

    @Value("${fee.amount}")
    private Integer amount;

    @Bean
    public DefinitionLister definitionLister() {
        return new DefinitionLister();
    }

    public Integer amount() {
        return amount;
    }
}

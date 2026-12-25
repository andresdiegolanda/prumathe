package club.lab13;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** The two post processors. They are beans too; being static, their methods can run very early. */
@Configuration
public class PostProcessorsConfig {

    @Bean
    public static DefinitionReader definitionReader() {
        return new DefinitionReader("feeService");
    }

    @Bean
    public static InitWatcher initWatcher() {
        return new InitWatcher();
    }
}

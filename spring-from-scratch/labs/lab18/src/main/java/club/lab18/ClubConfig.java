package club.lab18;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

/** Finds the beans of this package, and asks Spring to apply the aspects that it finds among them. */
@Configuration
@ComponentScan
@EnableAspectJAutoProxy
public class ClubConfig {
}

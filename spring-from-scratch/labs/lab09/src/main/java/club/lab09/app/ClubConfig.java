package club.lab09.app;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

/** It declares no bean. It asks the container to look for them, from this package down. */
@Configuration
@ComponentScan
public class ClubConfig {
}

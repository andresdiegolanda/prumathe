package club.lab09.app;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Clock is a class of Java: nobody can write an annotation on it, so a method declares the bean. */
@Configuration
public class ClockConfig {

    /** A clock that is always on the same day, so that the lab prints the same every time. */
    @Bean
    public Clock clock() {
        return Clock.fixed(Instant.parse("2026-03-14T10:00:00Z"), ZoneOffset.UTC);
    }
}

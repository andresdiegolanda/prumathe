package club.lab12;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class LightsConfig {

    @Bean(initMethod = "turnOn", destroyMethod = "turnOff")
    CourtLights courtLights() {
        return new CourtLights();
    }
}

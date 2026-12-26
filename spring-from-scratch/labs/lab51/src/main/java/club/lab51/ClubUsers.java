package club.lab51;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;

/** Who can sign in, and with which role. In this lab the password of the three is club. */
@Configuration
public class ClubUsers {

    @Bean
    public UserDetailsService users() {
        return new InMemoryUserDetailsManager(
                User.withUsername("ana").password("{noop}club").roles("MEMBER").build(),
                User.withUsername("bruno").password("{noop}club").roles("TREASURER").build(),
                User.withUsername("carla").password("{noop}club").roles("ADMIN").build());
    }
}

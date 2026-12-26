package club.lab54;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;

/** The users of the club, and the role of each one. The rules are not here: see SecurityConfig. */
@Configuration
public class ClubUsers {

    @Bean
    public UserDetailsService users() {
        return new InMemoryUserDetailsManager(
                user("ana", "MEMBER"),
                user("bruno", "TREASURER"),
                user("carla", "ADMIN"));
    }

    /** {noop}: the password is stored as it is. Only good for a lab. */
    private static UserDetails user(String name, String role) {
        return User.withUsername(name).password("{noop}club").roles(role).build();
    }
}

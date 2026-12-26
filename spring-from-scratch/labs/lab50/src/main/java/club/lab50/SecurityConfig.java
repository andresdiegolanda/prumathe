package club.lab50;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;

/** Where the users come from, how a password is compared, and how it is asked for. */
@Configuration
public class SecurityConfig extends WebSecurityConfigurerAdapter {

    /** Every request has to be authenticated, and there are two ways of saying who you are. */
    @Override
    protected void configure(HttpSecurity http) throws Exception {
        http.authorizeRequests().anyRequest().authenticated();
        http.formLogin();
        http.httpBasic();
    }

    /** Hashes with BCrypt, and compares each stored password as its prefix says. */
    @Bean
    PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories.createDelegatingPasswordEncoder();
    }

    /** The three users of the lab, in memory. The password of the three is club. */
    @Bean
    @Profile("!accounts")
    UserDetailsService users(PasswordEncoder encoder) {
        String hash = encoder.encode("club"); // what is kept is this, not the password

        return new InMemoryUserDetailsManager(
                User.withUsername("ana").password(hash).roles("MEMBER").build(),
                User.withUsername("bruno").password(hash).roles("TREASURER").build(),
                User.withUsername("carla").password(hash).roles("ADMIN").build());
    }
}

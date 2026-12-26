package club.lab51;

import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;

/** Who may do what. The rules are read from top to bottom, and the first one that matches decides. */
@Configuration
public class SecurityConfig extends WebSecurityConfigurerAdapter {

    @Override
    protected void configure(HttpSecurity http) throws Exception {
        http
            .csrf().disable() // no browser forms here: only programs call this API
            .httpBasic().and()
            .authorizeRequests()
                .mvcMatchers(HttpMethod.GET, "/bookings").permitAll()
                .mvcMatchers(HttpMethod.DELETE, "/bookings/**").hasRole("ADMIN")
                .mvcMatchers("/members/**").hasAnyRole("TREASURER", "ADMIN")
                .anyRequest().authenticated();
    }
}

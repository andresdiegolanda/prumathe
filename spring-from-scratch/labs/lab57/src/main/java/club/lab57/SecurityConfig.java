package club.lab57;

import org.springframework.boot.actuate.autoconfigure.security.servlet.EndpointRequest;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;

/** Who may do what: the endpoints of Actuator, the courts, and the desk of the treasurer. */
@Configuration
public class SecurityConfig extends WebSecurityConfigurerAdapter {

    @Override
    protected void configure(HttpSecurity http) throws Exception {
        http
            .csrf().disable() // no browser forms here: only programs call this API
            .httpBasic().and()
            .authorizeRequests()
                .requestMatchers(EndpointRequest.to("health")).permitAll()
                .requestMatchers(EndpointRequest.toLinks()).hasRole("ADMIN") // /actuator, the list of them
                .requestMatchers(EndpointRequest.to("beans", "mappings")).hasRole("ADMIN")
                .mvcMatchers(HttpMethod.GET, "/bookings").permitAll()
                .mvcMatchers("/bookings/**").authenticated()
                .mvcMatchers(HttpMethod.DELETE, "/bookings/**").hasRole("ADMIN")
                .mvcMatchers("/members/**", "/fees/**", "/month-end").hasAnyRole("TREASURER", "ADMIN")
                .anyRequest().authenticated();
    }
}

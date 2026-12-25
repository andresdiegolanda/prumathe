package club.lab07;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.jdbc.datasource.DriverManagerDataSource;

/** Only for when nobody activated a profile. ClubConfig does not import it. */
@Configuration
@Profile("default")
public class DefaultDataConfig {

    @Bean
    public DataSource dataSource() {
        // It only keeps the address: nobody connects in this lab.
        return new DriverManagerDataSource("jdbc:h2:mem:default");
    }
}

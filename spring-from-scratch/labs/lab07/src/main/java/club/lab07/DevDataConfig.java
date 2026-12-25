package club.lab07;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.jdbc.datasource.DriverManagerDataSource;

/** The database of whoever develops: it lives in memory. */
@Configuration
@Profile("dev")
public class DevDataConfig {

    @Bean
    public DataSource dataSource() {
        // It only keeps the address: nobody connects in this lab.
        return new DriverManagerDataSource("jdbc:h2:mem:club");
    }
}

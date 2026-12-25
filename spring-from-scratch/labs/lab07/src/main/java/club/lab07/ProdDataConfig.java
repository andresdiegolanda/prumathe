package club.lab07;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.jdbc.datasource.DriverManagerDataSource;

/** The real database of the club. */
@Configuration
@Profile("prod")
public class ProdDataConfig {

    @Bean
    public DataSource dataSource() {
        // It only keeps the address: nobody connects in this lab.
        return new DriverManagerDataSource("jdbc:postgresql://db.club.example/club");
    }
}

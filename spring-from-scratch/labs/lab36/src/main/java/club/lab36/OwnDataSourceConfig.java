package club.lab36;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.jdbc.datasource.DriverManagerDataSource;

/** A DataSource written by the club. It takes part only when the profile "own" is active. */
@Configuration
@Profile("own")
public class OwnDataSourceConfig {

    @Bean
    public DataSource clubDataSource() {
        return new DriverManagerDataSource("jdbc:h2:mem:own"); // no pool: a new connection each time
    }
}

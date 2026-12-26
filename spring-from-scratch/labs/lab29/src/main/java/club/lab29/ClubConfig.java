package club.lab29;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.EnableTransactionManagement;

/** Everything except the AuditLog: JoinedConfig and SeparateConfig bring one each. */
@Configuration
@EnableTransactionManagement
public class ClubConfig {

    @Bean
    DataSource dataSource() {
        return new EmbeddedDatabaseBuilder()
                .setType(EmbeddedDatabaseType.H2)
                .generateUniqueName(true)
                .addScripts("schema.sql", "data.sql", "audit.sql")
                .build();
    }

    @Bean
    JdbcTemplate jdbcTemplate(DataSource dataSource) {
        return new JdbcTemplate(dataSource);
    }

    @Bean
    PlatformTransactionManager transactionManager(DataSource dataSource) {
        return new DataSourceTransactionManager(dataSource);
    }

    @Bean
    FeeService feeService(JdbcTemplate jdbc, AuditLog audit) {
        return new FeeService(jdbc, audit);
    }

    @Bean
    FeeDesk feeDesk(JdbcTemplate jdbc) {
        return new FeeDesk(jdbc);
    }

    @Bean
    SevenWays sevenWays() {
        return new SevenWays();
    }
}

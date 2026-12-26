package club.lab28;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;

/** The database and the services. Nothing here speaks about transactions. */
@Configuration
public class DataConfig {

    @Bean
    public DataSource dataSource() {
        return new EmbeddedDatabaseBuilder()
                .setType(EmbeddedDatabaseType.H2)
                .generateUniqueName(true)
                .addScripts("schema.sql", "data.sql", "receipts.sql")
                .build();
    }

    @Bean
    public JdbcTemplate jdbcTemplate(DataSource dataSource) {
        return new JdbcTemplate(dataSource);
    }

    @Bean
    public LooseFeeService looseFeeService(JdbcTemplate jdbc) {
        return new LooseFeeService(jdbc);
    }

    @Bean
    public FeeService feeService(JdbcTemplate jdbc) {
        return new FeeService(jdbc);
    }

    @Bean
    public TreasuryService treasuryService(JdbcTemplate jdbc) {
        return new TreasuryService(jdbc);
    }
}

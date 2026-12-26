package club.lab30;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@Configuration
@EnableTransactionManagement
public class ClubConfig {

    /** A new database for each context: no experiment sees the data of another one. */
    @Bean
    public DataSource dataSource() {
        return new EmbeddedDatabaseBuilder()
                .setType(EmbeddedDatabaseType.H2)
                .generateUniqueName(true)
                .addScripts("schema.sql", "data.sql", "more-fees.sql")
                .build();
    }

    @Bean
    public PlatformTransactionManager transactionManager(DataSource dataSource) {
        return new DataSourceTransactionManager(dataSource);
    }

    @Bean
    public JdbcTemplate jdbcTemplate(DataSource dataSource) {
        return new JdbcTemplate(dataSource);
    }

    @Bean
    public Ledger ledger(JdbcTemplate jdbcTemplate) {
        return new Ledger(jdbcTemplate);
    }

    @Bean
    public PaymentGateway paymentGateway() {
        return new PaymentGateway();
    }

    @Bean
    public FeeService feeService(Ledger ledger, PaymentGateway paymentGateway) {
        return new FeeService(ledger, paymentGateway);
    }
}

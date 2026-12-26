package club.lab31;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.annotation.EnableTransactionManagement;

/** The configuration of the club. The tests use it as it is: it does not know about them. */
@Configuration
@EnableTransactionManagement
public class ClubConfig {

    @Bean
    public DataSource dataSource() {
        return new EmbeddedDatabaseBuilder()
                .setType(EmbeddedDatabaseType.H2)
                .generateUniqueName(true)
                .addScripts("schema.sql", "data.sql", "more-members.sql")
                .build();
    }

    /** The transaction of a test is opened and closed with this bean too. */
    @Bean
    public PlatformTransactionManager transactionManager(DataSource dataSource) {
        return new DataSourceTransactionManager(dataSource);
    }

    @Bean
    public JdbcTemplate jdbcTemplate(DataSource dataSource) {
        return new JdbcTemplate(dataSource);
    }

    @Bean
    public PaymentRepository paymentRepository(JdbcTemplate jdbcTemplate) {
        return new PaymentRepository(jdbcTemplate);
    }

    @Bean
    public FeeService feeService(PaymentRepository payments) {
        return new FeeService(payments);
    }
}

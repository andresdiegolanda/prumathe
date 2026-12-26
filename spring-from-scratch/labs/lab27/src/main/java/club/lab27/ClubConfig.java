package club.lab27;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;

/** The club. It does not say which database: it asks for a DataSource. */
@Configuration
public class ClubConfig {

    @Bean
    JdbcTemplate jdbcTemplate(DataSource dataSource) {
        return new JdbcTemplate(dataSource);
    }

    @Bean
    MemberRepository memberRepository(JdbcTemplate jdbcTemplate) {
        return new MemberRepository(jdbcTemplate);
    }
}

package club.lab29;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;
import org.springframework.jdbc.core.JdbcTemplate;

@Configuration
@Import(ClubConfig.class)
public class SeparateConfig {

    @Bean
    AuditLog auditLog(JdbcTemplate jdbc) {
        return new SeparateAuditLog(jdbc);
    }
}

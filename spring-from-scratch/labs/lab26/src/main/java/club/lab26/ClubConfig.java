package club.lab26;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;

@Configuration
public class ClubConfig {

    /** An H2 database in memory, new for each context: the club, and one more member called Ana. */
    @Bean
    public DataSource dataSource() {
        return new EmbeddedDatabaseBuilder()
                .setType(EmbeddedDatabaseType.H2)
                .generateUniqueName(true)
                .addScripts("schema.sql", "data.sql", "second-ana.sql")
                .build();
    }

    @Bean
    public JdbcTemplate jdbcTemplate(DataSource dataSource) {
        return new JdbcTemplate(dataSource);
    }

    @Bean
    public PlainMemberRepository plainMemberRepository(DataSource dataSource) {
        return new PlainMemberRepository(dataSource);
    }

    @Bean
    public MemberRepository memberRepository(JdbcTemplate jdbc) {
        return new MemberRepository(jdbc);
    }

    @Bean
    public MemberDesk memberDesk(MemberRepository members) {
        return new MemberDesk(members);
    }
}

package club.lab07;

import javax.sql.DataSource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;

/** No profile here: the repository always enters, and it needs a DataSource from one of the others. */
@Configuration
@Import({DevDataConfig.class, ProdDataConfig.class})
public class ClubConfig {

    @Bean
    public MemberRepository memberRepository(DataSource dataSource) {
        return new MemberRepository(dataSource);
    }
}

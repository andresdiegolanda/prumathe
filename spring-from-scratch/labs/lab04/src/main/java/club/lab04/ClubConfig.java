package club.lab04;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;

/** The application: what the club does with its members. The repository comes from the other class. */
@Configuration
@Import(StorageConfig.class)
public class ClubConfig {

    @Bean
    public MemberService memberService(MemberRepository repository) {
        return new MemberService(repository);
    }
}

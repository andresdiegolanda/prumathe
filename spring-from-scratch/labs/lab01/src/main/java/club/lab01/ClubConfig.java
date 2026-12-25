package club.lab01;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** The recipe: which objects the container creates and how they connect. */
@Configuration
public class ClubConfig {

    @Bean
    public MemberRepository memberRepository() {
        return new InMemoryMemberRepository();
    }

    @Bean
    public MemberService memberService(MemberRepository repository) {
        return new MemberService(repository);
    }
}

package club.lab01;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** The recipes, one for each bean: how the container creates it and what it asks for. */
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

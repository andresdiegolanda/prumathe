package club.lab04;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** The infrastructure: where the members are kept. It does not know who will use them. */
@Configuration
public class StorageConfig {

    @Bean
    public MemberRepository memberRepository() {
        System.out.println("memberRepository() runs");
        return new InMemoryMemberRepository();
    }
}

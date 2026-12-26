package club.lab13;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** The configuration: from each method the container takes one recipe, the definition of a bean. */
@Configuration
public class ClubConfig {

    @Bean
    public MemberRepository memberRepository() {
        return new MemberRepository("Ana", "Bruno");
    }

    @Bean(initMethod = "prepare", destroyMethod = "finish")
    public FeeService feeService() {
        return new FeeService();
    }
}

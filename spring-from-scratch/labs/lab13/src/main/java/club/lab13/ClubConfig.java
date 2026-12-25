package club.lab13;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** The recipe: from each method the container takes a bean definition. */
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

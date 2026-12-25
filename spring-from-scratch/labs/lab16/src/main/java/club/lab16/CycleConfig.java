package club.lab16;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Each of these two beans asks for the other one in its constructor. */
@Configuration
public class CycleConfig {

    @Bean
    public MemberService memberService(FeeService fees) {
        return new MemberService(fees);
    }

    @Bean
    public FeeService feeService(MemberService members) {
        return new FeeService(members);
    }
}

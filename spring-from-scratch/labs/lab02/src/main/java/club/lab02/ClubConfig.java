package club.lab02;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** One method for each bean. Both services call the method of the repository. */
@Configuration
public class ClubConfig {

    @Bean
    public MemberRepository memberRepository() {
        System.out.println("memberRepository() runs");
        return new InMemoryMemberRepository();
    }

    @Bean
    public MemberService memberService() {
        return new MemberService(memberRepository());
    }

    @Bean
    public BookingService bookingService() {
        return new BookingService(memberRepository());
    }
}

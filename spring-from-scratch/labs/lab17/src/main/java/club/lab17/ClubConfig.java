package club.lab17;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

/** Four beans of the club, and the aspect. No bean mentions the log. */
@Configuration
@EnableAspectJAutoProxy // asks Spring to apply the aspects that it finds
public class ClubConfig {

    @Bean
    public CallLog callLog() {
        return new CallLog();
    }

    @Bean
    public FeeService feeService() {
        return new FeeService();
    }

    @Bean
    public BookingService bookingService() {
        return new BookingService();
    }

    @Bean
    public MemberService memberService() {
        return new MemberService();
    }

    @Bean
    public NoticeBoard noticeBoard() {
        return new NoticeBoard();
    }
}

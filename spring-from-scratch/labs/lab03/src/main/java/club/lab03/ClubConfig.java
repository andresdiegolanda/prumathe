package club.lab03;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Three beans: one MemberService, and two of the type PaymentMethod. */
@Configuration
public class ClubConfig {

    @Bean
    public MemberService memberService() {
        return new MemberService();
    }

    @Bean
    public PaymentMethod cash() {
        return new CashPayment();
    }

    @Bean
    public PaymentMethod card() {
        return new CardPayment();
    }
}

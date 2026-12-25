package club.lab07;

import java.util.List;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

/** Here the profile goes on each method: one class, and each bean with its own condition. */
@Configuration
public class NoticeConfig {

    @Bean
    @Profile("prod")
    public Notifier emailNotifier() {
        return new EmailNotifier();
    }

    @Bean
    @Profile("!prod")
    public Notifier consoleNotifier() {
        return new ConsoleNotifier();
    }

    @Bean
    @Profile("demo")
    public SampleMembers sampleMembers() {
        return new SampleMembers(List.of("Ana", "Bruno"));
    }

    @Bean
    public NoticeService noticeService(Notifier notifier) {
        return new NoticeService(notifier);
    }
}

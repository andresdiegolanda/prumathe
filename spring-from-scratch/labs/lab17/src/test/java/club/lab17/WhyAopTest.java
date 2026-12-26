package club.lab17;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.List;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.aop.support.AopUtils;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

class WhyAopTest {

    /** Three classes, and the line of the log written in each one. There is no Spring here. */
    @Test
    @Order(1)
    void copiedThreeTimes() {
        List<String> printed = print(() -> {
            new FeesWithLog().pay("Ana");
            new BookingsWithLog().book("Ana");
            new MembersWithLog().join("Zoe");
        });

        assertEquals(List.of("log: pay", "paid: Ana", "log: book", "booked: Ana", "log: join", "joined: Zoe"), printed);
    }

    /** One method never got its copy of the line, and nothing says so. */
    @Test
    @Order(2)
    void forgottenCopy() {
        BookingsWithLog bookings = new BookingsWithLog();

        List<String> printed = print(() -> {
            bookings.book("Ana");
            bookings.cancel("Ana");
        });

        assertEquals(List.of("log: book", "booked: Ana", "cancelled: Ana"), printed);
    }

    /** The three classes without the line, and one aspect that has it. */
    @Test
    @Order(3)
    void oneAspect() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            FeeService fees = context.getBean(FeeService.class);
            BookingService bookings = context.getBean(BookingService.class);
            MemberService members = context.getBean(MemberService.class);

            List<String> printed = print(() -> {
                fees.pay("Ana");
                bookings.book("Ana");
                members.join("Zoe");
            });

            assertEquals(List.of("log: pay", "paid: Ana", "log: book", "booked: Ana", "log: join", "joined: Zoe"), printed);
        }
    }

    /** The method that was forgotten before: now the rule reaches it. */
    @Test
    @Order(4)
    void nothingForgotten() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            BookingService bookings = context.getBean(BookingService.class);

            List<String> printed = print(() -> {
                bookings.book("Ana");
                bookings.cancel("Ana");
            });

            assertEquals(List.of("log: book", "booked: Ana", "log: cancel", "cancelled: Ana"), printed);
        }
    }

    /** A bean that the rule does not reach: its call has no line of the log. */
    @Test
    @Order(5)
    void outOfReach() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            FeeService fees = context.getBean(FeeService.class);
            NoticeBoard board = context.getBean(NoticeBoard.class);

            List<String> printed = print(() -> {
                fees.pay("Ana");
                board.read();
            });

            assertEquals(List.of("log: pay", "paid: Ana", "notice: closed on Monday"), printed);
        }
    }

    /** The context has just started and nobody has called yet: the proxies are already there. */
    @Test
    @Order(6)
    void wovenAtStartup() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            Object fees = context.getBean("feeService");
            Object board = context.getBean("noticeBoard");

            System.out.println("feeService is a proxy? " + AopUtils.isAopProxy(fees));
            System.out.println("noticeBoard is a proxy? " + AopUtils.isAopProxy(board));

            assertTrue(AopUtils.isAopProxy(fees));
            assertTrue(fees.getClass().getSimpleName().startsWith("FeeService$$EnhancerBySpringCGLIB$$"));
            assertFalse(AopUtils.isAopProxy(board));
            assertSame(NoticeBoard.class, board.getClass());
        }
    }

    /** The same services with another rule, which only names one bean. */
    @Test
    @Order(7)
    void narrowRule() {
        try (var context = new AnnotationConfigApplicationContext(BookingsOnlyConfig.class)) {
            FeeService fees = context.getBean(FeeService.class);
            BookingService bookings = context.getBean(BookingService.class);
            MemberService members = context.getBean(MemberService.class);

            List<String> printed = print(() -> {
                fees.pay("Ana");
                bookings.book("Ana");
                members.join("Zoe");
            });

            assertEquals(List.of("paid: Ana", "log: book", "booked: Ana", "joined: Zoe"), printed);
        }
    }

    @Aspect
    static class BookingsLog {

        @Before("bean(bookingService)")
        void write(JoinPoint call) {
            System.out.println("log: " + call.getSignature().getName());
        }
    }

    @Configuration
    @EnableAspectJAutoProxy
    static class BookingsOnlyConfig {

        @Bean
        BookingsLog bookingsLog() {
            return new BookingsLog();
        }

        @Bean
        FeeService feeService() {
            return new FeeService();
        }

        @Bean
        BookingService bookingService() {
            return new BookingService();
        }

        @Bean
        MemberService memberService() {
            return new MemberService();
        }
    }

    /** Runs an action, shows what it prints, and returns those lines so that they can be checked. */
    private static List<String> print(Runnable action) {
        PrintStream terminal = System.out;
        ByteArrayOutputStream copy = new ByteArrayOutputStream();
        System.setOut(new PrintStream(copy, true));
        try {
            action.run();
        } finally {
            System.setOut(terminal);
        }
        System.out.print(copy);
        return copy.toString().lines().toList();
    }
}

package club.lab16;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.aop.support.AopUtils;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.beans.factory.BeanCurrentlyInCreationException;
import org.springframework.beans.factory.NoSuchBeanDefinitionException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.DependsOn;
import org.springframework.context.annotation.Lazy;

class CreationOrderTest {

    /** Each bean prints a line when it is created. Nobody asks for any of them. */
    @Test
    @Order(1)
    void startupOrder() {
        List<String> printed = print(() -> {
            try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
                System.out.println("The context is ready");
            }
        });

        assertEquals(List.of(
                "courtList created: empty",
                "bookingService created: it sees 0 courts",
                "courtLoader created: it adds 2 courts",
                "The context is ready"), printed);
    }

    /** The same beans, but one of them declares that the loader goes first. */
    @Test
    @Order(2)
    void withDependsOn() {
        List<String> printed = print(() -> {
            try (var context = new AnnotationConfigApplicationContext(OrderedConfig.class)) {
                System.out.println("The context is ready");
            }
        });

        assertEquals(List.of(
                "courtList created: empty",
                "courtLoader created: it adds 2 courts",
                "bookingService created: it sees 2 courts",
                "The context is ready"), printed);
    }

    /** A lazy bean is not created with the context, but when somebody asks for it. */
    @Test
    @Order(4)
    void lazyBean() {
        List<String> printed = print(() -> {
            try (var context = new AnnotationConfigApplicationContext(ReportConfig.class)) {
                System.out.println("The context is ready");
                YearReport first = context.getBean(YearReport.class);
                YearReport second = context.getBean(YearReport.class);
                System.out.println("Same report twice? " + (first == second));
            }
        });

        assertEquals(List.of(
                "The context is ready",
                "yearReport created",
                "Same report twice? true"), printed);
    }

    /** The report is still lazy, but a bean that is not lazy asks for it. */
    @Test
    @Order(5)
    void lazyButNeeded() {
        List<String> printed = print(() -> {
            try (var context = new AnnotationConfigApplicationContext(MeetingConfig.class)) {
                System.out.println("The context is ready");
            }
        });

        assertEquals(List.of(
                "yearReport created",
                "annualMeeting created",
                "The context is ready"), printed);
    }

    /** Two beans that need each other in the constructor: neither of them can go first. */
    @Test
    @Order(6)
    void cycle() {
        List<String> printed = print(() -> {
            BeanCreationException failure = assertThrows(BeanCreationException.class,
                    () -> new AnnotationConfigApplicationContext(CycleConfig.class));
            Throwable cause = failure.getMostSpecificCause();

            System.out.println("The context did not start");
            System.out.println("Cause: " + cause.getClass().getSimpleName());

            assertSame(BeanCurrentlyInCreationException.class, cause.getClass());
            assertEquals("memberService", ((BeanCurrentlyInCreationException) cause).getBeanName());
        });

        assertEquals(List.of(
                "The context did not start",
                "Cause: BeanCurrentlyInCreationException"), printed);
    }

    /** The same two classes. One of them receives a proxy, which looks for the bean when it is called. */
    @Test
    @Order(7)
    void lazyParameter() {
        List<String> printed = print(() -> {
            try (var context = new AnnotationConfigApplicationContext(LazyCycleConfig.class)) {
                MemberService members = context.getBean(MemberService.class);
                System.out.println("Did it receive a proxy? " + AopUtils.isAopProxy(members.fees()));
                System.out.println(members.card(1));

                String realClass = members.fees().getClass().getSimpleName();
                assertTrue(realClass.startsWith("FeeService$$EnhancerBySpringCGLIB$$"));
            }
        });

        assertEquals(List.of(
                "memberService created",
                "feeService created",
                "Did it receive a proxy? true",
                "Ana: up to date"), printed);
    }

    /** With setters, both objects are created first and connected later. */
    @Test
    @Order(8)
    void cycleWithSetters() {
        List<String> printed = print(() -> {
            try (var context = new AnnotationConfigApplicationContext(SetterConfig.class)) {
                System.out.println("The context is ready");
                assertSame(context.getBean(FeeDesk.class), context.getBean(MemberDesk.class).fees);
                assertSame(context.getBean(MemberDesk.class), context.getBean(FeeDesk.class).members);
            }
        });

        assertEquals(List.of(
                "memberDesk created",
                "feeDesk created",
                "feeDesk receives memberDesk, which has no fees yet",
                "memberDesk receives feeDesk, which is complete",
                "The context is ready"), printed);
    }

    /** The loader is written first in the configuration, and nothing else changes. */
    @Test
    void loaderWrittenFirst() {
        List<String> printed = print(() -> {
            try (var context = new AnnotationConfigApplicationContext(LoaderFirstConfig.class)) {
                System.out.println("The context is ready");
            }
        });

        assertEquals(List.of(
                "courtList created: empty",
                "courtLoader created: it adds 2 courts",
                "bookingService created: it sees 2 courts",
                "The context is ready"), printed);
    }

    /** A name in @DependsOn that belongs to no bean. */
    @Test
    @Order(3)
    void wrongName() {
        BeanCreationException failure = assertThrows(BeanCreationException.class,
                () -> new AnnotationConfigApplicationContext(WrongNameConfig.class));
        Throwable cause = failure.getMostSpecificCause();

        System.out.println("Cause: " + cause.getClass().getSimpleName());

        assertSame(NoSuchBeanDefinitionException.class, cause.getClass());
        assertEquals("loader", ((NoSuchBeanDefinitionException) cause).getBeanName());
    }

    /** With @Lazy on the parameter, a bean that does not exist is only missed on the first call. */
    @Test
    void lazyMissing() {
        List<String> printed = print(() -> {
            try (var context = new AnnotationConfigApplicationContext(LazyMissingConfig.class)) {
                System.out.println("The context is ready");
                MemberService members = context.getBean(MemberService.class);
                RuntimeException failure = assertThrows(NoSuchBeanDefinitionException.class, () -> members.card(1));
                System.out.println("On the call: " + failure.getClass().getSimpleName());
            }
        });

        assertEquals(List.of(
                "memberService created",
                "The context is ready",
                "On the call: NoSuchBeanDefinitionException"), printed);
    }

    /** The report without @Lazy: it is created with the context, though nobody asks for it. */
    @Test
    void notLazy() {
        List<String> printed = print(() -> {
            try (var context = new AnnotationConfigApplicationContext(EagerReportConfig.class)) {
                System.out.println("The context is ready");
            }
        });

        assertEquals(List.of("yearReport created", "The context is ready"), printed);
    }

    @Configuration
    static class OrderedConfig {

        @Bean
        @DependsOn("courtLoader")
        BookingService bookingService(CourtList courts) {
            return new BookingService(courts);
        }

        @Bean
        CourtLoader courtLoader(CourtList courts) {
            return new CourtLoader(courts);
        }

        @Bean
        CourtList courtList() {
            return new CourtList();
        }
    }

    @Configuration
    static class MeetingConfig {

        @Bean
        @Lazy
        YearReport yearReport() {
            return new YearReport();
        }

        @Bean
        AnnualMeeting annualMeeting(YearReport report) {
            return new AnnualMeeting(report);
        }
    }

    /** It is not lazy, and it needs the report. */
    static class AnnualMeeting {

        AnnualMeeting(YearReport report) {
            System.out.println("annualMeeting created");
        }
    }

    @Configuration
    static class LazyCycleConfig {

        @Bean
        MemberService memberService(@Lazy FeeService fees) {
            return new MemberService(fees);
        }

        @Bean
        FeeService feeService(MemberService members) {
            return new FeeService(members);
        }
    }

    /** Nobody declares the FeeService that this method asks for. */
    @Configuration
    static class LazyMissingConfig {

        @Bean
        MemberService memberService(@Lazy FeeService fees) {
            return new MemberService(fees);
        }
    }

    @Configuration
    static class SetterConfig {

        @Bean
        MemberDesk memberDesk() {
            return new MemberDesk();
        }

        @Bean
        FeeDesk feeDesk() {
            return new FeeDesk();
        }
    }

    /** Asks for the other desk in a setter: the constructor needs nothing. */
    static class MemberDesk {

        FeeDesk fees;

        MemberDesk() {
            System.out.println("memberDesk created");
        }

        @Autowired
        void setFees(FeeDesk fees) {
            this.fees = fees;
            System.out.println("memberDesk receives feeDesk, which "
                    + (fees.members == null ? "has no members yet" : "is complete"));
        }
    }

    static class FeeDesk {

        MemberDesk members;

        FeeDesk() {
            System.out.println("feeDesk created");
        }

        @Autowired
        void setMembers(MemberDesk members) {
            this.members = members;
            System.out.println("feeDesk receives memberDesk, which "
                    + (members.fees == null ? "has no fees yet" : "is complete"));
        }
    }

    @Configuration
    static class LoaderFirstConfig {

        @Bean
        CourtLoader courtLoader(CourtList courts) {
            return new CourtLoader(courts);
        }

        @Bean
        BookingService bookingService(CourtList courts) {
            return new BookingService(courts);
        }

        @Bean
        CourtList courtList() {
            return new CourtList();
        }
    }

    @Configuration
    static class WrongNameConfig {

        @Bean
        @DependsOn("loader")
        BookingService bookingService(CourtList courts) {
            return new BookingService(courts);
        }

        @Bean
        CourtLoader courtLoader(CourtList courts) {
            return new CourtLoader(courts);
        }

        @Bean
        CourtList courtList() {
            return new CourtList();
        }
    }

    @Configuration
    static class EagerReportConfig {

        @Bean
        YearReport yearReport() {
            return new YearReport();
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
            System.out.print(copy);
        }
        return copy.toString().lines().toList();
    }
}

package club.lab03;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.BeanNotOfRequiredTypeException;
import org.springframework.beans.factory.NoSuchBeanDefinitionException;
import org.springframework.beans.factory.NoUniqueBeanDefinitionException;
import org.springframework.boot.SpringApplication;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

class GetBeanTest {

    /** The context creates the bean while it starts, before anybody asks for it. */
    @Test
    @Order(1)
    void startsFirst() {
        LoudConfig.events.clear();
        LoudConfig.say("Starting the context");
        try (var context = new AnnotationConfigApplicationContext(LoudConfig.class)) {
            LoudConfig.say("The context is ready");
            MemberService service = context.getBean(MemberService.class);
            LoudConfig.say(service.greet("Ana"));
        }

        assertEquals(List.of("Starting the context", "memberService() runs", "The context is ready", "Hello, Ana"),
                LoudConfig.events);
    }

    /** Without a class between the parentheses, the context is empty and has not started. */
    @Test
    @Order(2)
    void emptyContext() {
        try (var context = new AnnotationConfigApplicationContext()) {
            var problem = assertThrows(IllegalStateException.class, () -> context.getBean(MemberService.class));
            System.out.println("Before refresh: " + problem.getClass().getSimpleName());

            context.register(ClubConfig.class);
            context.refresh();
            MemberService service = context.getBean(MemberService.class);
            System.out.println("After refresh: " + service.greet("Ana"));

            assertTrue(problem.getMessage().endsWith("has not been refreshed yet"));
            assertEquals("Hello, Ana", service.greet("Ana"));
        }
    }

    /** By type, by name, and by both. What changes is what Java knows about the answer. */
    @Test
    @Order(3)
    void threeWays() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            MemberService byType = context.getBean(MemberService.class);
            Object byName = context.getBean("memberService");
            MemberService byBoth = context.getBean("memberService", MemberService.class);

            System.out.println("By type: " + byType.greet("Ana"));
            System.out.println("By name: " + ((MemberService) byName).greet("Ana"));
            System.out.println("By both: " + byBoth.greet("Ana"));
            System.out.println("Same object? " + (byType == byName && byName == byBoth));

            assertEquals("Hello, Ana", byType.greet("Ana"));
            assertSame(byType, byName);
            assertSame(byType, byBoth);
        }
    }

    /** Zero candidates: a type that no bean has, and a name that no bean has. */
    @Test
    @Order(4)
    void noCandidate() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            var noType = assertThrows(NoSuchBeanDefinitionException.class,
                    () -> context.getBean(BookingService.class));
            var noName = assertThrows(NoSuchBeanDefinitionException.class,
                    () -> context.getBean("creditCard"));

            System.out.println(noType.getMessage());
            System.out.println(noName.getMessage());

            assertEquals(BookingService.class, noType.getBeanType());
            assertEquals("creditCard", noName.getBeanName());
        }
    }

    /** Two candidates: the context does not choose. */
    @Test
    @Order(5)
    void twoCandidates() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            var problem = assertThrows(NoSuchBeanDefinitionException.class,
                    () -> context.getBean(PaymentMethod.class));
            var candidates = ((NoUniqueBeanDefinitionException) problem).getBeanNamesFound();

            System.out.println(problem.getClass().getSimpleName());
            System.out.println("Candidates: " + candidates);

            assertSame(NoUniqueBeanDefinitionException.class, problem.getClass());
            assertEquals(List.of("cash", "card"), new ArrayList<>(candidates));
        }
    }

    /** The name chooses the bean, and the type checks it. */
    @Test
    @Order(6)
    void nameAndType() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            PaymentMethod card = context.getBean("card", PaymentMethod.class);
            var problem = assertThrows(BeanNotOfRequiredTypeException.class,
                    () -> context.getBean("card", MemberService.class));

            System.out.println(card.pay("Ana", 30));
            System.out.println(problem.getMessage());

            assertEquals("Ana pays 30 by card", card.pay("Ana", 30));
            assertSame(CardPayment.class, problem.getActualType());
        }
    }

    /** Spring Boot creates the context for you, and returns it. */
    @Test
    @Order(7)
    void withSpringApplication() {
        try (var context = SpringApplication.run(ClubConfig.class)) {
            MemberService service = context.getBean(MemberService.class);

            System.out.println(context.getClass().getSimpleName());
            System.out.println(service.greet("Ana"));

            assertSame(AnnotationConfigApplicationContext.class, context.getClass());
            assertEquals("Hello, Ana", service.greet("Ana"));
        }
    }

    /** One bean, whose method says when it runs. */
    @Configuration
    static class LoudConfig {

        static final List<String> events = new ArrayList<>();

        static void say(String event) {
            System.out.println(event);
            events.add(event);
        }

        @Bean
        MemberService memberService() {
            say("memberService() runs");
            return new MemberService();
        }
    }
}

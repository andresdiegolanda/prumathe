package club.lab02;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import java.util.stream.Stream;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.parsing.BeanDefinitionParsingException;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

class BeanMethodsTest {

    /** The names of the beans of the club. Spring adds some of its own, which are left out here. */
    @Test
    @Order(1)
    void listNames() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            List<String> names = Stream.of(context.getBeanDefinitionNames())
                    .filter(name -> !name.startsWith("org.springframework"))
                    .toList();

            names.forEach(System.out::println);

            assertEquals(List.of("clubConfig", "memberRepository", "memberService", "bookingService"), names);
        }
    }

    /** With a name in the annotation, the name of the method is not used. */
    @Test
    @Order(2)
    void renamedBean() {
        try (var context = new AnnotationConfigApplicationContext(RenamedConfig.class)) {
            System.out.println("Is there a greeter? " + context.containsBean("greeter"));
            System.out.println("Is there a memberService? " + context.containsBean("memberService"));

            assertTrue(context.containsBean("greeter"));
            assertFalse(context.containsBean("memberService"));
        }
    }

    /** Without a container, ClubConfig is a class like any other: two calls, two objects. */
    @Test
    @Order(3)
    void plainCalls() {
        ClubConfig config = new ClubConfig();
        MemberRepository first = config.memberRepository();
        MemberRepository second = config.memberRepository();

        System.out.println("Same repository? " + (first == second));

        assertNotSame(first, second);
    }

    /** In the container, both services call memberRepository() and receive the same object. */
    @Test
    @Order(4)
    void oneRepository() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            MemberService members = context.getBean(MemberService.class);
            BookingService bookings = context.getBean(BookingService.class);

            System.out.println("Same repository? " + (members.repository() == bookings.repository()));

            assertSame(members.repository(), bookings.repository());
            assertEquals("Court 1 for Ana", bookings.book(1, "Court 1"));
        }
    }

    /** The same recipes without the subclass: each call runs the method again. */
    @Test
    @Order(5)
    void withoutSubclass() {
        try (var context = new AnnotationConfigApplicationContext(NoSubclassConfig.class)) {
            MemberService members = context.getBean(MemberService.class);
            BookingService bookings = context.getBean(BookingService.class);

            System.out.println("Same repository? " + (members.repository() == bookings.repository()));

            assertNotSame(members.repository(), bookings.repository());
        }
    }

    /** The configuration that the container uses is not exactly your class. */
    @Test
    @Order(6)
    void realClass() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            ClubConfig config = context.getBean(ClubConfig.class);
            Class<?> real = config.getClass();

            System.out.println("Is it ClubConfig? " + (real == ClubConfig.class));
            System.out.println("Does it extend ClubConfig? " + (real.getSuperclass() == ClubConfig.class));
            System.out.println("Does its name say CGLIB? " + real.getName().contains("CGLIB"));

            assertNotSame(ClubConfig.class, real);
            assertSame(ClubConfig.class, real.getSuperclass());
            assertTrue(real.getName().contains("CGLIB"));
        }
    }

    /** A final class cannot have a subclass, so the context does not start. */
    @Test
    @Order(7)
    void finalClass() {
        var problem = assertThrows(BeanDefinitionParsingException.class,
                () -> new AnnotationConfigApplicationContext(FinalConfig.class));
        String reason = problem.getMessage().lines().findFirst().orElse("");

        System.out.println(reason);

        assertTrue(reason.contains("may not be final"));
    }

    @Configuration
    static class RenamedConfig {

        @Bean
        MemberRepository memberRepository() {
            return new InMemoryMemberRepository();
        }

        @Bean("greeter")
        MemberService memberService() {
            return new MemberService(memberRepository());
        }
    }

    /** The same three methods as ClubConfig. Only the first line is different. */
    @Configuration(proxyBeanMethods = false)
    static class NoSubclassConfig {

        @Bean
        MemberRepository memberRepository() {
            System.out.println("memberRepository() runs");
            return new InMemoryMemberRepository();
        }

        @Bean
        MemberService memberService() {
            return new MemberService(memberRepository());
        }

        @Bean
        BookingService bookingService() {
            return new BookingService(memberRepository());
        }
    }

    @Configuration
    static final class FinalConfig {

        @Bean
        MemberRepository memberRepository() {
            return new InMemoryMemberRepository();
        }
    }
}

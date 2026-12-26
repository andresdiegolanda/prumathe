package club.lab01;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertSame;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

class WhoCreatesTest {

    /** Each service creates its own repository, and nobody outside can choose another one. */
    @Test
    @Order(1)
    void createsItsOwn() {
        TiedMemberService first = new TiedMemberService();
        TiedMemberService second = new TiedMemberService();

        System.out.println(first.greet(1));
        System.out.println("Same repository in both? " + (first.repository() == second.repository()));

        assertEquals("Hello, Ana", first.greet(1));
        assertNotSame(first.repository(), second.repository());
    }

    /** Dependency injection by hand: you create both objects and connect them. */
    @Test
    @Order(2)
    void withNew() {
        MemberRepository repository = new InMemoryMemberRepository();
        MemberService service = new MemberService(repository);

        System.out.println(service.greet(1));

        assertEquals("Hello, Ana", service.greet(1));
        assertSame(repository, service.repository());
    }

    /** The container creates both objects from their recipes and connects them. */
    @Test
    @Order(3)
    void withContainer() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            MemberService service = context.getBean(MemberService.class);
            MemberRepository repository = context.getBean(MemberRepository.class);

            System.out.println(service.greet(1));
            System.out.println("Is its repository the bean? " + (service.repository() == repository));

            assertEquals("Hello, Ana", service.greet(1));
            assertSame(repository, service.repository());
        }
    }

    /** Another repository, by hand. MemberService does not change. */
    @Test
    @Order(4)
    void testRepository() {
        MemberRepository onlyZoe = id -> new Member(id, "Zoe");
        MemberService service = new MemberService(onlyZoe);

        System.out.println(service.greet(1));

        assertEquals("Hello, Zoe", service.greet(1));
    }

    /** Another repository, in the container: another configuration, the same MemberService. */
    @Test
    @Order(5)
    void testRepositoryInContainer() {
        try (var context = new AnnotationConfigApplicationContext(TestClubConfig.class)) {
            MemberService service = context.getBean(MemberService.class);

            System.out.println(service.greet(1));

            assertEquals("Hello, Zoe", service.greet(1));
        }
    }

    @Configuration
    static class TestClubConfig {

        @Bean
        MemberRepository memberRepository() {
            return id -> new Member(id, "Zoe");
        }

        @Bean
        MemberService memberService(MemberRepository repository) {
            return new MemberService(repository);
        }
    }
}

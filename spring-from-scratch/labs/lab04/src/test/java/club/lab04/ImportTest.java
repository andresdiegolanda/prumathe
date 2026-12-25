package club.lab04;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.List;
import java.util.stream.Stream;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.NoSuchBeanDefinitionException;
import org.springframework.beans.factory.UnsatisfiedDependencyException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;

class ImportTest {

    /** The container receives one class, and has the beans of two. */
    @Test
    @Order(1)
    void oneEntry() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            List<String> names = Stream.of(context.getBeanDefinitionNames())
                    .filter(name -> !name.startsWith("org.springframework"))
                    .toList();

            names.forEach(System.out::println);

            assertEquals(List.of("clubConfig", "club.lab04.StorageConfig", "memberRepository", "memberService"), names);
        }
    }

    /** The parameter receives the bean that the other class declares. */
    @Test
    @Order(2)
    void byParameter() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            MemberService service = context.getBean(MemberService.class);
            MemberRepository repository = context.getBean(MemberRepository.class);

            System.out.println(service.greet(1));
            System.out.println("Is its repository the bean? " + (service.repository() == repository));

            assertEquals("Hello, Ana", service.greet(1));
            assertSame(repository, service.repository());
        }
    }

    /** The configuration class is a bean too, so it can receive the repository in a field. */
    @Test
    @Order(3)
    void byField() {
        try (var context = new AnnotationConfigApplicationContext(FieldConfig.class)) {
            MemberService service = context.getBean(MemberService.class);
            MemberRepository repository = context.getBean(MemberRepository.class);

            System.out.println(service.greet(1));
            System.out.println("Is its repository the bean? " + (service.repository() == repository));

            assertEquals("Hello, Ana", service.greet(1));
            assertSame(repository, service.repository());
        }
    }

    /** Without the import nobody declares a repository, and the context does not start. */
    @Test
    @Order(4)
    void withoutImport() {
        var problem = assertThrows(UnsatisfiedDependencyException.class,
                () -> new AnnotationConfigApplicationContext(NoImportConfig.class));
        var missing = (NoSuchBeanDefinitionException) problem.getMostSpecificCause();

        System.out.println(problem.getClass().getSimpleName());
        System.out.println("Bean that could not be created: " + problem.getBeanName());
        System.out.println("Type that is missing: " + missing.getBeanType().getSimpleName());

        assertEquals("memberService", problem.getBeanName());
        assertEquals(MemberRepository.class, missing.getBeanType());
    }

    /** The same class without the import, and the other one given to the container beside it. */
    @Test
    @Order(5)
    void bothGiven() {
        try (var context = new AnnotationConfigApplicationContext(NoImportConfig.class, StorageConfig.class)) {
            MemberService service = context.getBean(MemberService.class);

            System.out.println(service.greet(1));

            assertEquals("Hello, Ana", service.greet(1));
        }
    }

    /** Two classes import the same one: it is read once, and there is one repository. */
    @Test
    @Order(6)
    void importedTwice() {
        try (var context = new AnnotationConfigApplicationContext(WholeClubConfig.class)) {
            MemberService members = context.getBean(MemberService.class);
            BookingService bookings = context.getBean(BookingService.class);
            int repositories = context.getBeansOfType(MemberRepository.class).size();

            System.out.println("Repositories: " + repositories);
            System.out.println("Same repository? " + (members.repository() == bookings.repository()));

            assertEquals(1, repositories);
            assertSame(members.repository(), bookings.repository());
        }
    }

    /** Asks for the repository in a field of the class, and not in a parameter of the method. */
    @Configuration
    @Import(StorageConfig.class)
    static class FieldConfig {

        @Autowired
        private MemberRepository repository;

        @Bean
        MemberService memberService() {
            return new MemberService(repository);
        }
    }

    /** The same method as ClubConfig. Only the import is missing. */
    @Configuration
    static class NoImportConfig {

        @Bean
        MemberService memberService(MemberRepository repository) {
            return new MemberService(repository);
        }
    }
}

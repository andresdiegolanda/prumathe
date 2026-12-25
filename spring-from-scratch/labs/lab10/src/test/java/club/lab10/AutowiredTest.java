package club.lab10;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.lang.reflect.Field;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.beans.factory.NoSuchBeanDefinitionException;
import org.springframework.beans.factory.UnsatisfiedDependencyException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.stereotype.Service;

/** Each container receives the list of its classes: a class that is not in the list is not a bean. */
class AutowiredTest {

    /** Three classes ask for the repository in three places, and all three receive the same bean. */
    @Test
    @Order(1)
    void threeDoors() {
        try (var context = new AnnotationConfigApplicationContext(InMemoryMemberRepository.class,
                ConstructorService.class, SetterService.class, FieldService.class)) {
            var repository = context.getBean(MemberRepository.class);
            var byConstructor = context.getBean(ConstructorService.class);
            var bySetter = context.getBean(SetterService.class);
            var byField = context.getBean(FieldService.class);

            System.out.println("Constructor: " + byConstructor.greet(1));
            System.out.println("Setter: " + bySetter.greet(1));
            System.out.println("Field: " + byField.greet(1));

            assertEquals("Hello, Ana", byConstructor.greet(1));
            assertEquals("Hello, Ana", bySetter.greet(1));
            assertEquals("Hello, Ana", byField.greet(1));
            assertSame(repository, byConstructor.repository());
            assertSame(repository, bySetter.repository());
            assertSame(repository, byField.repository());
        }
    }

    /** With only one constructor there is nothing to choose, and the annotation is not needed. */
    @Test
    @Order(2)
    void oneConstructor() {
        var constructors = ConstructorService.class.getDeclaredConstructors();
        boolean annotated = constructors[0].isAnnotationPresent(Autowired.class);

        try (var context = new AnnotationConfigApplicationContext(InMemoryMemberRepository.class,
                ConstructorService.class)) {
            String greeting = context.getBean(ConstructorService.class).greet(1);

            System.out.println("Constructors: " + constructors.length);
            System.out.println("With @Autowired? " + annotated);
            System.out.println(greeting);

            assertEquals(1, constructors.length);
            assertFalse(annotated);
            assertEquals("Hello, Ana", greeting);
        }
    }

    /** With two constructors, the annotation says which one the container has to use. */
    @Test
    @Order(3)
    void twoConstructors() {
        var problem = assertThrows(BeanCreationException.class,
                () -> new AnnotationConfigApplicationContext(InMemoryMemberRepository.class, UnmarkedService.class));
        String reason = problem.getMessage();
        System.out.println("Without @Autowired: " + problem.getClass().getSimpleName());
        System.out.println("Does it miss a default constructor? " + reason.contains("No default constructor found"));
        assertEquals(BeanCreationException.class, problem.getClass());
        assertTrue(reason.contains("No default constructor found"));

        try (var context = new AnnotationConfigApplicationContext(InMemoryMemberRepository.class,
                MarkedService.class)) {
            String greeting = context.getBean(MarkedService.class).greet(1);

            System.out.println("With @Autowired: " + greeting);

            assertEquals("Hello, Ana", greeting);
        }
    }

    /** Nobody gives the container a repository. The three doors end in the same way. */
    @Test
    @Order(4)
    void noCandidate() {
        for (Class<?> service : List.of(ConstructorService.class, SetterService.class, FieldService.class)) {
            var problem = assertThrows(UnsatisfiedDependencyException.class,
                    () -> new AnnotationConfigApplicationContext(service));
            Throwable cause = problem.getCause();

            System.out.println(service.getSimpleName() + ": " + cause.getClass().getSimpleName());

            assertEquals(NoSuchBeanDefinitionException.class, cause.getClass());
        }
    }

    /** With required = false, a missing candidate is not a problem: the setter is not called. */
    @Test
    @Order(5)
    void optionalSetter() {
        try (var without = new AnnotationConfigApplicationContext(PaymentService.class)) {
            String paid = without.getBean(PaymentService.class).pay("Ana");
            System.out.println(paid);
            assertEquals("Ana paid: no receipt", paid);
        }
        try (var with = new AnnotationConfigApplicationContext(PaymentService.class, MailReceipts.class)) {
            String paid = with.getBean(PaymentService.class).pay("Ana");
            System.out.println(paid);
            assertEquals("Ana paid: receipt by mail", paid);
        }
    }

    /** An Optional always arrives: empty without a candidate, and with the bean when there is one. */
    @Test
    @Order(6)
    void optionalParameter() {
        try (var without = new AnnotationConfigApplicationContext(DeskService.class);
                var with = new AnnotationConfigApplicationContext(DeskService.class, MailReceipts.class)) {
            boolean alone = without.getBean(DeskService.class).sendsReceipts();
            boolean equipped = with.getBean(DeskService.class).sendsReceipts();

            System.out.println("Without the bean, is it present? " + alone);
            System.out.println("With the bean, is it present? " + equipped);

            assertFalse(alone);
            assertTrue(equipped);
        }
    }

    /** No Spring here: the test creates each service with new. */
    @Test
    @Order(7)
    void withoutSpring() {
        MemberRepository onlyZoe = id -> new Member(id, "Zoe");

        ConstructorService byConstructor = new ConstructorService(onlyZoe);
        System.out.println("Constructor: " + byConstructor.greet(1));

        FieldService byField = new FieldService();
        var problem = assertThrows(NullPointerException.class, () -> byField.greet(1));
        System.out.println("Field: " + problem.getClass().getSimpleName());

        assertEquals("Hello, Zoe", byConstructor.greet(1));
        assertNull(byField.repository());
    }

    /** What it takes to put a repository in the private field without Spring. */
    @Test
    @Order(8)
    void fieldByHand() throws Exception {
        MemberRepository onlyZoe = id -> new Member(id, "Zoe");
        FieldService service = new FieldService();

        Field field = FieldService.class.getDeclaredField("repository");
        field.setAccessible(true);
        field.set(service, onlyZoe);

        System.out.println("Field: " + service.greet(1));

        assertEquals("Hello, Zoe", service.greet(1));
    }

    /** SetterService without its @Autowired: the container does not call the setter. */
    @Test
    void forgottenAnnotation() {
        try (var context = new AnnotationConfigApplicationContext(InMemoryMemberRepository.class,
                ForgottenService.class)) {
            var service = context.getBean(ForgottenService.class);
            var problem = assertThrows(NullPointerException.class, () -> service.greet(1));

            System.out.println("Setter: " + problem.getClass().getSimpleName());

            assertNull(service.repository);
        }
    }

    @Service
    static class ForgottenService {

        private MemberRepository repository;

        public void setRepository(MemberRepository repository) {
            this.repository = repository;
        }

        String greet(int id) {
            return "Hello, " + repository.findById(id).name();
        }
    }

    /** Two constructors, and nothing that says which one is for the container. */
    @Service
    static class UnmarkedService {

        private final MemberRepository repository;
        private final String greeting;

        UnmarkedService(MemberRepository repository) {
            this(repository, "Hello");
        }

        UnmarkedService(MemberRepository repository, String greeting) {
            this.repository = repository;
            this.greeting = greeting;
        }

        String greet(int id) {
            return greeting + ", " + repository.findById(id).name();
        }
    }

    /** The same two constructors, with one of them marked. */
    @Service
    static class MarkedService {

        private final MemberRepository repository;
        private final String greeting;

        @Autowired
        MarkedService(MemberRepository repository) {
            this(repository, "Hello");
        }

        MarkedService(MemberRepository repository, String greeting) {
            this.repository = repository;
            this.greeting = greeting;
        }

        String greet(int id) {
            return greeting + ", " + repository.findById(id).name();
        }
    }
}

package club.lab05;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Scope;

class ScopesTest {

    /** Without @Scope the bean is a singleton: whoever asks gets the same object. */
    @Test
    @Order(1)
    void sharedPriceList() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            System.out.println("The container is ready");
            PriceList first = context.getBean(PriceList.class);
            PriceList second = context.getBean(PriceList.class);
            PriceList third = context.getBean(PriceList.class);

            System.out.println("first == second? " + (first == second));
            System.out.println("second == third? " + (second == third));

            assertSame(first, second);
            assertSame(second, third);
        }
    }

    /** With prototype, the method of the bean runs each time you ask. */
    @Test
    @Order(2)
    void newForms() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            System.out.println("The container is ready");
            BookingForm first = context.getBean(BookingForm.class);
            BookingForm second = context.getBean(BookingForm.class);
            BookingForm third = context.getBean(BookingForm.class);

            System.out.println("first == second? " + (first == second));
            System.out.println("second == third? " + (second == third));

            assertNotSame(first, second);
            assertNotSame(second, third);
            assertNotSame(first, third);
        }
    }

    /** The same form without its @Scope: it becomes one more singleton. */
    @Test
    void formWithoutScope() {
        try (var context = new AnnotationConfigApplicationContext(NoScopeConfig.class)) {
            System.out.println("The container is ready");
            BookingForm first = context.getBean(BookingForm.class);
            BookingForm second = context.getBean(BookingForm.class);

            System.out.println("first == second? " + (first == second));

            assertSame(first, second);
        }
    }

    /** A singleton is one for each definition of each container, not one for each class. */
    @Test
    @Order(3)
    void onePerDefinition() {
        try (var club = new AnnotationConfigApplicationContext(TwoListsConfig.class);
                var otherClub = new AnnotationConfigApplicationContext(TwoListsConfig.class)) {
            Object winter = club.getBean("winterPrices");
            Object summer = club.getBean("summerPrices");
            Object otherWinter = otherClub.getBean("winterPrices");

            System.out.println("The same one again? " + (winter == club.getBean("winterPrices")));
            System.out.println("Another definition? " + (winter == summer));
            System.out.println("Another container? " + (winter == otherWinter));

            assertSame(winter, club.getBean("winterPrices"));
            assertNotSame(winter, summer);
            assertNotSame(winter, otherWinter);
        }
    }

    /** A prototype inside a singleton: the desk was created once, so it received one form. */
    @Test
    @Order(4)
    void frozenForm() {
        try (var context = new AnnotationConfigApplicationContext(DeskConfig.class)) {
            System.out.println("The container is ready");
            BookingDesk desk = context.getBean(BookingDesk.class);
            BookingForm before = desk.form();
            List<String> ana = desk.book("Ana", "Court 1");
            List<String> bruno = desk.book("Bruno", "Court 2");
            BookingForm after = desk.form();

            System.out.println("Ana: " + ana);
            System.out.println("Bruno: " + bruno);

            assertEquals(List.of("Court 1 for Ana"), ana);
            assertEquals(List.of("Court 1 for Ana", "Court 2 for Bruno"), bruno);
            assertSame(before, after);
        }
    }

    /** The other desk asks the container in each booking, and gets a new form each time. */
    @Test
    @Order(5)
    void freshForm() {
        try (var context = new AnnotationConfigApplicationContext(DeskConfig.class)) {
            System.out.println("The container is ready");
            AskingDesk desk = context.getBean(AskingDesk.class);
            List<String> ana = desk.book("Ana", "Court 1");
            List<String> bruno = desk.book("Bruno", "Court 2");

            System.out.println("Ana: " + ana);
            System.out.println("Bruno: " + bruno);

            assertEquals(List.of("Court 1 for Ana"), ana);
            assertEquals(List.of("Court 2 for Bruno"), bruno);
        }
    }

    /** The scope request belongs to a web application, and this container is not of one. */
    @Test
    @Order(6)
    void requestWithoutWeb() {
        try (var context = new AnnotationConfigApplicationContext(RequestConfig.class)) {
            System.out.println("The container is ready");

            var problem = assertThrows(IllegalStateException.class, () -> context.getBean(BookingForm.class));

            System.out.println(problem.getMessage());

            assertEquals("No Scope registered for scope name 'request'", problem.getMessage());
        }
    }

    @Configuration
    static class NoScopeConfig {

        @Bean
        BookingForm bookingForm() {
            System.out.println("bookingForm() runs");
            return new BookingForm();
        }
    }

    /** Two definitions of the same class. */
    @Configuration
    static class TwoListsConfig {

        @Bean
        PriceList winterPrices() {
            return new PriceList();
        }

        @Bean
        PriceList summerPrices() {
            return new PriceList();
        }
    }

    @Configuration
    static class RequestConfig {

        @Bean
        @Scope("request")
        BookingForm bookingForm() {
            return new BookingForm();
        }
    }
}

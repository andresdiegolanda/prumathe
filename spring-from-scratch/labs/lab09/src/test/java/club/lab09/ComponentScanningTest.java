package club.lab09;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import club.lab09.app.ClubConfig;
import club.lab09.app.ClubService;
import club.lab09.app.bookings.BookingService;
import club.lab09.app.bookings.WaitingList;
import club.lab09.app.fees.FeeService;
import club.lab09.app.members.InMemoryMemberRepository;
import club.lab09.app.members.MemberService;
import club.lab09.setup.SetupConfig;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.time.Clock;
import java.util.List;
import java.util.stream.Stream;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Controller;
import org.springframework.stereotype.Repository;
import org.springframework.stereotype.Service;

class ComponentScanningTest {

    /** ClubConfig declares no bean. The scan finds the classes that have a mark. */
    @Test
    @Order(1)
    void scanFromHere() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            System.out.println("InMemoryMemberRepository? " + has(context, InMemoryMemberRepository.class));
            System.out.println("MemberService? " + has(context, MemberService.class));
            System.out.println("WaitingList? " + has(context, WaitingList.class));
            System.out.println(context.getBean(MemberService.class).greet(1));

            assertTrue(has(context, InMemoryMemberRepository.class));
            assertTrue(has(context, MemberService.class));
            assertFalse(has(context, WaitingList.class));
            assertEquals("Hello, Ana", context.getBean(MemberService.class).greet(1));
        }
    }

    /** The name comes from the class, unless the annotation brings one. */
    @Test
    @Order(2)
    void beanNames() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            for (Class<?> type : List.of(InMemoryMemberRepository.class, MemberService.class, BookingService.class)) {
                System.out.println(type.getSimpleName() + " -> " + context.getBeanNamesForType(type)[0]);
            }

            assertTrue(context.containsBean("inMemoryMemberRepository"));
            assertTrue(context.containsBean("memberService"));
            assertTrue(context.containsBean("frontDesk"));
            assertFalse(context.containsBean("bookingService"));
        }
    }

    /** SetupConfig says the same as ClubConfig, from a package that has nothing else. */
    @Test
    @Order(3)
    void scanFromSetup() {
        try (var context = new AnnotationConfigApplicationContext(SetupConfig.class)) {
            System.out.println(names(context));

            assertEquals(List.of("setupConfig"), names(context));
        }
    }

    /** With the package written, it does not matter where the configuration class is. */
    @Test
    @Order(4)
    void scanNamedPackage() {
        try (var context = new AnnotationConfigApplicationContext(WholeClubConfig.class)) {
            names(context).forEach(System.out::println);

            assertEquals(List.of("clockConfig", "clubConfig", "clock", "feeService", "frontDesk",
                    "inMemoryMemberRepository", "memberService").stream().sorted().toList(), names(context));
        }
    }

    /** A package further down: only what is in it. */
    @Test
    @Order(5)
    void scanOnePackage() {
        try (var context = new AnnotationConfigApplicationContext(MembersConfig.class)) {
            System.out.println(names(context));

            assertEquals(List.of("inMemoryMemberRepository", "memberService"), names(context));
        }
    }

    /** What the marks of Spring have written on top of them. */
    @Test
    @Order(6)
    void stereotypes() {
        for (Class<?> mark : List.of(Service.class, Repository.class, Controller.class, Configuration.class)) {
            System.out.println("@" + mark.getSimpleName() + " has @Component? " + mark.isAnnotationPresent(Component.class));

            assertTrue(mark.isAnnotationPresent(Component.class));
        }
    }

    /** The mark of the club has no @Component on top: it has @Service, which does. */
    @Test
    @Order(7)
    void ownAnnotation() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            System.out.println("@ClubService has @Component? " + ClubService.class.isAnnotationPresent(Component.class));
            System.out.println("@ClubService has @Service? " + ClubService.class.isAnnotationPresent(Service.class));
            System.out.println("FeeService? " + has(context, FeeService.class));

            assertFalse(ClubService.class.isAnnotationPresent(Component.class));
            assertTrue(ClubService.class.isAnnotationPresent(Service.class));
            assertTrue(has(context, FeeService.class));
            assertEquals(30, context.getBean(FeeService.class).monthly());
        }
    }

    /** An annotation of your own with nothing on top is not a mark: the scan passes by. */
    @Test
    @Order(8)
    void markWithoutStereotype() {
        try (var context = new AnnotationConfigApplicationContext("club.lab09")) {
            System.out.println("FeeService? " + has(context, FeeService.class));
            System.out.println("PriceList? " + has(context, PriceList.class));

            assertTrue(has(context, FeeService.class));
            assertFalse(has(context, PriceList.class));
            assertTrue(has(context, MembersConfig.class));
        }
    }

    /** Clock is of Java and has no mark. It is a bean because a method declares it. */
    @Test
    @Order(9)
    void libraryClass() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            System.out.println("Clock has @Component? " + Clock.class.isAnnotationPresent(Component.class));
            System.out.println("Is there a clock? " + context.containsBean("clock"));
            System.out.println(context.getBean(BookingService.class).book("Court 1"));

            assertFalse(Clock.class.isAnnotationPresent(Component.class));
            assertTrue(context.containsBean("clock"));
            assertEquals("Court 1, 2026-03-14", context.getBean(BookingService.class).book("Court 1"));
        }
    }

    /** Is there a bean of this class? */
    private static boolean has(ApplicationContext context, Class<?> type) {
        return context.getBeanNamesForType(type).length > 0;
    }

    /** The names of the beans, in alphabetical order, without the ones of Spring or of this test. */
    private static List<String> names(ApplicationContext context) {
        return Stream.of(context.getBeanDefinitionNames())
                .filter(name -> !name.startsWith("org.springframework") && !name.startsWith("componentScanningTest"))
                .sorted()
                .toList();
    }

    @Configuration
    @ComponentScan(basePackages = "club.lab09.app")
    static class WholeClubConfig {
    }

    @Configuration
    @ComponentScan(basePackages = "club.lab09.app.members")
    static class MembersConfig {
    }

    @Retention(RetentionPolicy.RUNTIME)
    @interface PlainNote {
    }

    /** It is next to MembersConfig, which the same scan does find. */
    @PlainNote
    static class PriceList {
    }
}

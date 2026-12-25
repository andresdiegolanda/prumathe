package club.lab07;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import java.util.stream.Stream;
import javax.sql.DataSource;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.NoSuchBeanDefinitionException;
import org.springframework.beans.factory.UnsatisfiedDependencyException;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.jdbc.datasource.DriverManagerDataSource;

class ProfilesTest {

    /** With dev active, the class of prod leaves no trace in the container. */
    @Test
    @Order(1)
    void devProfile() {
        try (var context = new AnnotationConfigApplicationContext()) {
            context.getEnvironment().setActiveProfiles("dev");
            context.register(ClubConfig.class);
            context.refresh();
            String[] active = context.getEnvironment().getActiveProfiles();

            System.out.println("Database: " + databaseOf(context));
            System.out.println("Is there a DevDataConfig? " + has(context, DevDataConfig.class));
            System.out.println("Is there a ProdDataConfig? " + has(context, ProdDataConfig.class));

            assertArrayEquals(new String[] {"dev"}, active);
            assertEquals("jdbc:h2:mem:club", databaseOf(context));
            assertTrue(has(context, DevDataConfig.class));
            assertFalse(has(context, ProdDataConfig.class));
        }
    }

    /** The same, chosen from outside the code: the property can also come from the command line. */
    @Test
    @Order(2)
    void fromProperty() {
        System.setProperty("spring.profiles.active", "prod");
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            System.out.println("Database: " + databaseOf(context));

            assertEquals("jdbc:postgresql://db.club.example/club", databaseOf(context));
        } finally {
            System.clearProperty("spring.profiles.active");
        }
    }

    /** Both active: both classes enter, and there is one bean called dataSource. */
    @Test
    void bothDatabases() {
        try (var context = start("prod,dev", ClubConfig.class)) {
            System.out.println("Is there a DevDataConfig? " + has(context, DevDataConfig.class));
            System.out.println("Is there a ProdDataConfig? " + has(context, ProdDataConfig.class));
            System.out.println("Database: " + databaseOf(context));

            assertTrue(has(context, DevDataConfig.class));
            assertTrue(has(context, ProdDataConfig.class));
            assertEquals(1, context.getBeanNamesForType(DataSource.class).length);
            assertEquals("jdbc:postgresql://db.club.example/club", databaseOf(context));
        }
    }

    /** Nobody activated a profile: neither class enters, and the repository has nothing to receive. */
    @Test
    @Order(3)
    void noProfile() {
        var problem = assertThrows(UnsatisfiedDependencyException.class, () -> start("", ClubConfig.class));
        var cause = (NoSuchBeanDefinitionException) problem.getMostSpecificCause();

        System.out.println("It did not start. Bean: " + problem.getBeanName());
        System.out.println(cause.getClass().getSimpleName() + ": " + cause.getBeanType().getName());

        assertEquals("memberRepository", problem.getBeanName());
        assertEquals(DataSource.class, cause.getBeanType());
    }

    /** The profile default is active only while no other one is. */
    @Test
    @Order(4)
    void defaultProfile() {
        try (var context = start("", ClubConfig.class, DefaultDataConfig.class)) {
            System.out.println("With no profile: " + databaseOf(context));

            assertEquals("jdbc:h2:mem:default", databaseOf(context));
        }

        var problem = assertThrows(UnsatisfiedDependencyException.class,
                () -> start("demo", ClubConfig.class, DefaultDataConfig.class));

        System.out.println("With demo: " + problem.getMostSpecificCause().getClass().getSimpleName());

        assertEquals(NoSuchBeanDefinitionException.class, problem.getMostSpecificCause().getClass());
    }

    /** Two active profiles add up: what enters is what has either of them, or no profile at all. */
    @Test
    @Order(5)
    void twoProfiles() {
        try (var context = start("prod,demo", NoticeConfig.class)) {
            List<String> names = Stream.of(context.getBeanDefinitionNames())
                    .filter(name -> !name.startsWith("org.springframework"))
                    .toList();

            names.forEach(System.out::println);

            assertEquals(List.of("noticeConfig", "emailNotifier", "sampleMembers", "noticeService"), names);
        }
    }

    /** !prod is true whenever prod is not active, also when nothing is. */
    @Test
    @Order(6)
    void notProd() {
        try (var none = start("", NoticeConfig.class);
                var dev = start("dev", NoticeConfig.class);
                var prod = start("prod", NoticeConfig.class)) {
            System.out.println("none: " + none.getBean(NoticeService.class).feeIsDue("Ana"));
            System.out.println("dev:  " + dev.getBean(NoticeService.class).feeIsDue("Ana"));
            System.out.println("prod: " + prod.getBean(NoticeService.class).feeIsDue("Ana"));

            assertEquals("console, for Ana: your fee is due", none.getBean(NoticeService.class).feeIsDue("Ana"));
            assertEquals("console, for Ana: your fee is due", dev.getBean(NoticeService.class).feeIsDue("Ana"));
            assertEquals("email to Ana: your fee is due", prod.getBean(NoticeService.class).feeIsDue("Ana"));
        }
    }

    /** The profiles are read while the context starts. After that, changing them moves no bean. */
    @Test
    @Order(7)
    void tooLate() {
        try (var context = start("dev", NoticeConfig.class)) {
            context.getEnvironment().setActiveProfiles("prod");
            String[] active = context.getEnvironment().getActiveProfiles();

            System.out.println("Active now: " + String.join(",", active));
            System.out.println(context.getBean(NoticeService.class).feeIsDue("Ana"));

            assertArrayEquals(new String[] {"prod"}, active);
            assertFalse(has(context, EmailNotifier.class));
            assertEquals("console, for Ana: your fee is due", context.getBean(NoticeService.class).feeIsDue("Ana"));
        }
    }

    /** Starts a context with those profiles, separated by commas. An empty text activates none. */
    private static AnnotationConfigApplicationContext start(String profiles, Class<?>... configs) {
        var context = new AnnotationConfigApplicationContext();
        if (!profiles.isEmpty()) {
            context.getEnvironment().setActiveProfiles(profiles.split(","));
        }
        context.register(configs);
        context.refresh();
        return context;
    }

    /** The address of the database that the repository received. */
    private static String databaseOf(AnnotationConfigApplicationContext context) {
        DataSource dataSource = context.getBean(MemberRepository.class).dataSource();
        return ((DriverManagerDataSource) dataSource).getUrl();
    }

    private static boolean has(AnnotationConfigApplicationContext context, Class<?> type) {
        return context.getBeanNamesForType(type).length > 0;
    }
}

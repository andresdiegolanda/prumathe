package club.lab34;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.Banner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.context.annotation.PropertySource;
import org.springframework.core.NestedExceptionUtils;
import org.springframework.core.env.StandardEnvironment;
import org.springframework.core.env.SystemEnvironmentPropertySource;

class BootPropertiesTest {

    static final Map<String, Object> NO_VARIABLES = Map.of();

    /** Nobody named application.properties, and its values are there. */
    @Test
    @Order(1)
    void fromFile() {
        try (var context = start(ClubApplication.class, NO_VARIABLES)) {
            List<String> pile = pile(context, "fee.amount");
            String fee = context.getBean(FeeService.class).describe();

            pile.forEach(System.out::println);
            System.out.println(fee);

            assertEquals(List.of(
                    "systemProperties: null",
                    "systemEnvironment: null",
                    "random: null",
                    "application.properties: 20"), pile);
            assertEquals("Monthly fee: 20 EUR", fee);
        }
    }

    /** A file added with @PropertySource goes below application.properties. */
    @Test
    void propertySourceGoesBelow() {
        try (var context = start(OldFileApplication.class, NO_VARIABLES)) {
            List<String> pile = pile(context, "fee.amount");
            String fee = context.getBean(FeeService.class).describe();

            pile.forEach(System.out::println);
            System.out.println(fee);

            assertEquals(List.of(
                    "systemProperties: null",
                    "systemEnvironment: null",
                    "random: null",
                    "application.properties: 20",
                    "old-club.properties: 18"), pile);
            assertEquals("Monthly fee: 20 EUR", fee);
        }
    }

    /** With the profile summer there is one file more. It has the amount, and not the currency. */
    @Test
    @Order(2)
    void profileFile() {
        try (var context = start(ClubApplication.class, NO_VARIABLES, "--spring.profiles.active=summer")) {
            List<String> pile = pile(context, "fee.amount");
            String fee = context.getBean(FeeService.class).describe();

            pile.forEach(System.out::println);
            System.out.println(fee);

            assertEquals(List.of(
                    "commandLineArgs: null",
                    "systemProperties: null",
                    "systemEnvironment: null",
                    "random: null",
                    "application-summer.properties: 15",
                    "application.properties: 20"), pile);
            assertEquals("Monthly fee: 15 EUR", fee);
        }
    }

    /** The same key on the command line, in a variable, in the file of the profile and in the file. */
    @Test
    @Order(3)
    void fourPlaces() {
        try (var context = start(ClubApplication.class, Map.of("FEE_AMOUNT", "30"),
                "--spring.profiles.active=summer", "--fee.amount=35")) {
            List<String> pile = pile(context, "fee.amount");
            String fee = context.getBean(FeeService.class).describe();

            pile.forEach(System.out::println);
            System.out.println(fee);

            assertEquals(List.of(
                    "commandLineArgs: 35",
                    "systemProperties: null",
                    "systemEnvironment: 30",
                    "random: null",
                    "application-summer.properties: 15",
                    "application.properties: 20"), pile);
            assertEquals("Monthly fee: 35 EUR", fee);
        }
    }

    /** The same start without --fee.amount: the next source that has the key answers. */
    @Test
    @Order(4)
    void withoutTheTop() {
        try (var context = start(ClubApplication.class, Map.of("FEE_AMOUNT", "30"),
                "--spring.profiles.active=summer")) {
            List<String> pile = pile(context, "fee.amount");
            String fee = context.getBean(FeeService.class).describe();

            pile.forEach(System.out::println);
            System.out.println(fee);

            assertEquals(List.of(
                    "commandLineArgs: null",
                    "systemProperties: null",
                    "systemEnvironment: 30",
                    "random: null",
                    "application-summer.properties: 15",
                    "application.properties: 20"), pile);
            assertEquals("Monthly fee: 30 EUR", fee);
        }
    }

    /** Two files with the same name, one in each format. The argument asks Boot to look for "court" too. */
    @Test
    @Order(5)
    void twoFormats() {
        try (var context = start(ClubApplication.class, NO_VARIABLES, "--spring.config.name=application,court")) {
            List<String> files = pile(context, "court.price").subList(4, 6);
            String name = context.getEnvironment().getProperty("court.name");
            String price = context.getEnvironment().getProperty("court.price");

            files.forEach(System.out::println);
            System.out.println(name + " costs " + price);

            assertEquals(List.of("court.properties: 8", "court.yml: 9"), files);
            assertEquals("Court 1", name);
            assertEquals("8", price);
        }
    }

    /** Four keys with the same prefix become one object, with types, and that object is a bean. */
    @Test
    @Order(6)
    void groupOfProperties() {
        try (var context = start(ClubApplication.class, NO_VARIABLES)) {
            String text = context.getEnvironment().getProperty("fee.reminder");
            FeeProperties fee = context.getBean(FeeProperties.class);
            String reminder = context.getBean(ReminderService.class).describe();

            System.out.println("In the file: " + text);
            System.out.println("In the object: " + fee.getReminder().toHours() + " hours");
            System.out.println(reminder);

            assertEquals("3d", text);
            assertEquals(72, fee.getReminder().toHours());
            assertEquals("Pay 20 EUR by day 10, reminder 3 days before", reminder);
        }
    }

    /** The class has its annotation, but nobody enabled it: there is no bean to inject. */
    @Test
    void notEnabled() {
        Throwable reason = startupFailure(NotEnabledApplication.class);

        System.out.println(reason.getMessage());

        assertTrue(reason.getMessage().startsWith("No qualifying bean of type 'club.lab34.FeeProperties' available"));
    }

    /** Four ways to write the same key, each one in a source above the file. */
    @Test
    @Order(7)
    void fourSpellings() {
        int dash = dueDay(NO_VARIABLES, "--fee.due-day=11");
        int capital = dueDay(NO_VARIABLES, "--fee.dueDay=12");
        int underscore = dueDay(NO_VARIABLES, "--fee.due_day=13");
        int variable = dueDay(Map.of("FEE_DUEDAY", "14"));

        System.out.println("fee.due-day=11: day " + dash);
        System.out.println("fee.dueDay=12: day " + capital);
        System.out.println("fee.due_day=13: day " + underscore);
        System.out.println("FEE_DUEDAY=14: day " + variable);

        assertEquals(List.of(11, 12, 13, 14), List.of(dash, capital, underscore, variable));
    }

    /** The file says fee.due-day, and @Value asks for fee.dueDay: it does not find it. */
    @Test
    void valueWithCapital() {
        Throwable reason = startupFailure(CapitalApplication.class);

        System.out.println(reason.getMessage());

        assertEquals("Could not resolve placeholder 'fee.dueDay' in value \"${fee.dueDay}\"", reason.getMessage());
    }

    /** Starts the application as its main method does, with these environment variables and these arguments. */
    static ConfigurableApplicationContext start(Class<?> source, Map<String, Object> variables, String... args) {
        // Java cannot change its own environment variables, so a source of the test takes their place.
        var environment = new StandardEnvironment();
        environment.getPropertySources().replace("systemEnvironment",
                new SystemEnvironmentPropertySource("systemEnvironment", variables));
        var application = new SpringApplication(source);
        application.setEnvironment(environment);
        application.setBannerMode(Banner.Mode.OFF);
        return application.run(args);
    }

    /** The value of the key in each source, in the order in which the Environment looks at them. */
    static List<String> pile(ConfigurableApplicationContext context, String key) {
        List<String> lines = new ArrayList<>();
        for (var source : context.getEnvironment().getPropertySources()) {
            // This one has no values of its own: with it, Boot looks for a key in all the others.
            if (!source.getName().equals("configurationProperties")) {
                // Boot gives a file a long name. The name of the file is what is between brackets.
                String name = source.getName().replaceAll(".*\\[(.*?)].*", "$1");
                lines.add(name + ": " + source.getProperty(key));
            }
        }
        return lines;
    }

    static int dueDay(Map<String, Object> variables, String... args) {
        try (var context = start(ClubApplication.class, variables, args)) {
            return context.getBean(FeeProperties.class).getDueDay();
        }
    }

    /** Starts an application that has to fail, and returns the first cause. */
    static Throwable startupFailure(Class<?> source) {
        var problem = assertThrows(RuntimeException.class, () -> start(source, NO_VARIABLES));
        return NestedExceptionUtils.getMostSpecificCause(problem);
    }

    /** The application of the club, and one file more. */
    @Import(ClubApplication.class)
    @PropertySource("classpath:old-club.properties")
    static class OldFileApplication {
    }

    /** The service that needs the group, without @EnableConfigurationProperties. */
    @EnableAutoConfiguration
    @Import(ReminderService.class)
    static class NotEnabledApplication {
    }

    /** One bean that asks for the day with a capital letter. */
    @EnableAutoConfiguration
    static class CapitalApplication {

        @Bean
        String dueDay(@Value("${fee.dueDay}") int day) {
            return "Day " + day;
        }
    }
}

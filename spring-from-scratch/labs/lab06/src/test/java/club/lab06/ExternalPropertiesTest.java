package club.lab06;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;
import org.springframework.context.support.PropertySourcesPlaceholderConfigurer;
import org.springframework.core.NestedExceptionUtils;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.SystemEnvironmentPropertySource;

class ExternalPropertiesTest {

    /** A system property belongs to the whole JVM: it is removed so that it does not reach the next experiment. */
    @AfterEach
    void removeSystemProperty() {
        System.clearProperty("fee.amount");
    }

    /** The amount comes from the file. The currency is not there, so it comes from the default. */
    @Test
    @Order(1)
    void fromFile() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            String fee = context.getBean(FeeService.class).describe();
            String currency = context.getEnvironment().getProperty("fee.currency");
            int configurers = context.getBeanNamesForType(PropertySourcesPlaceholderConfigurer.class).length;

            System.out.println(fee);
            System.out.println("fee.currency in the Environment: " + currency);
            System.out.println("Configurers in the context: " + configurers);

            assertEquals("Monthly fee: 20 EUR", fee);
            assertNull(currency);
            assertEquals(0, configurers);
        }
    }

    /** With the wrong name in the annotation, the context does not start. */
    @Test
    void missingFile() {
        Throwable reason = startupFailure(WrongFileConfig.class);

        System.out.println(reason.getMessage());

        assertTrue(reason.getMessage().contains("[clubs.properties] cannot be opened"));
    }

    /** The pile of the Environment, from the source that is looked at first to the last one. */
    @Test
    @Order(2)
    void searchOrder() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            List<String> pile = pile(context.getEnvironment());

            pile.forEach(System.out::println);

            assertEquals(List.of(
                    "systemProperties: null",
                    "systemEnvironment: null",
                    "class path resource [club.properties]: 20"), pile);
        }
    }

    /** The same as starting the program with -Dfee.amount=25. */
    @Test
    @Order(3)
    void systemPropertyWins() {
        System.setProperty("fee.amount", "25");
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            List<String> pile = pile(context.getEnvironment());
            String fee = context.getBean(FeeService.class).describe();

            pile.forEach(System.out::println);
            System.out.println(fee);

            assertEquals(List.of(
                    "systemProperties: 25",
                    "systemEnvironment: null",
                    "class path resource [club.properties]: 20"), pile);
            assertEquals("Monthly fee: 25 EUR", fee);
        }
    }

    /** The system property arrives when the bean already has its value. */
    @Test
    void afterStart() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            System.setProperty("fee.amount", "25");
            List<String> pile = pile(context.getEnvironment());
            String fee = context.getBean(FeeService.class).describe();

            pile.forEach(System.out::println);
            System.out.println(fee);

            assertEquals("systemProperties: 25", pile.get(0));
            assertEquals("Monthly fee: 20 EUR", fee);
        }
    }

    /** Java cannot change its own environment variables, so the test puts a source of its own in that place. */
    @Test
    @Order(4)
    void environmentVariable() {
        try (var context = new AnnotationConfigApplicationContext()) {
            context.getEnvironment().getPropertySources().replace("systemEnvironment",
                    new SystemEnvironmentPropertySource("systemEnvironment", Map.of("FEE_AMOUNT", "30")));
            context.register(ClubConfig.class);
            context.refresh();
            List<String> pile = pile(context.getEnvironment());
            String fee = context.getBean(FeeService.class).describe();

            pile.forEach(System.out::println);
            System.out.println(fee);

            assertEquals(List.of(
                    "systemProperties: null",
                    "systemEnvironment: 30",
                    "class path resource [club.properties]: 20"), pile);
            assertEquals("Monthly fee: 30 EUR", fee);
        }
    }

    /** Two files with the same key: the one that is declared last goes above the other. */
    @Test
    @Order(5)
    void twoFiles() {
        try (var context = new AnnotationConfigApplicationContext(TwoFilesConfig.class)) {
            List<String> pile = pile(context.getEnvironment());
            String amount = context.getEnvironment().getProperty("fee.amount");

            pile.forEach(System.out::println);
            System.out.println("The Environment answers: " + amount);

            assertEquals(List.of(
                    "systemProperties: null",
                    "systemEnvironment: null",
                    "class path resource [summer.properties]: 15",
                    "class path resource [club.properties]: 20"), pile);
            assertEquals("15", amount);
        }
    }

    /** Nobody defines court.name, and there is no default. The context starts all the same. */
    @Test
    @Order(6)
    void missingProperty() {
        try (var context = new AnnotationConfigApplicationContext(SignConfig.class)) {
            CourtSign sign = context.getBean(CourtSign.class);

            System.out.println("The sign says: " + sign.text());

            assertEquals("${court.name}", sign.text());
        }
    }

    /** The same missing key, for a number: the text that is left cannot be converted. */
    @Test
    void missingNumber() {
        Throwable reason = startupFailure(CourtNumberConfig.class);

        System.out.println(reason.getClass().getSimpleName() + ": " + reason.getMessage());

        assertEquals("NumberFormatException", reason.getClass().getSimpleName());
        assertTrue(reason.getMessage().contains("${court.name}"));
    }

    /** The same recipe with the configurer: the missing key stops the startup. */
    @Test
    @Order(7)
    void strictConfigurer() {
        Throwable reason = startupFailure(StrictSignConfig.class);

        System.out.println(reason.getMessage());

        assertEquals("Could not resolve placeholder 'court.name' in value \"${court.name}\"", reason.getMessage());
    }

    /** With a default, the configurer has nothing to complain about. */
    @Test
    void strictWithDefault() {
        try (var context = new AnnotationConfigApplicationContext(StrictDefaultConfig.class)) {
            CourtSign sign = context.getBean(CourtSign.class);

            System.out.println("The sign says: " + sign.text());

            assertEquals("Court 1", sign.text());
        }
    }

    /** The value of fee.amount in each source, in the order in which the Environment looks at them. */
    static List<String> pile(ConfigurableEnvironment environment) {
        List<String> lines = new ArrayList<>();
        environment.getPropertySources().forEach(source ->
                lines.add(source.getName() + ": " + source.getProperty("fee.amount")));
        return lines;
    }

    /** Starts a context that has to fail, and returns the first cause. */
    static Throwable startupFailure(Class<?> config) {
        var problem = assertThrows(RuntimeException.class, () -> new AnnotationConfigApplicationContext(config));
        return NestedExceptionUtils.getMostSpecificCause(problem);
    }

    @Configuration
    @PropertySource("classpath:clubs.properties")
    static class WrongFileConfig {
    }

    @Configuration
    @PropertySource("classpath:club.properties")
    @PropertySource("classpath:summer.properties")
    static class TwoFilesConfig {
    }

    @Configuration
    static class SignConfig {

        @Bean
        CourtSign courtSign(@Value("${court.name}") String text) {
            return new CourtSign(text);
        }
    }

    /** The same method as SignConfig, asking for an int. */
    @Configuration
    static class CourtNumberConfig {

        @Bean
        CourtSign courtSign(@Value("${court.name}") int text) {
            return new CourtSign("Court " + text);
        }
    }

    /** The same method as SignConfig, and one bean more. */
    @Configuration
    static class StrictSignConfig {

        @Bean
        static PropertySourcesPlaceholderConfigurer configurer() {
            return new PropertySourcesPlaceholderConfigurer();
        }

        @Bean
        CourtSign courtSign(@Value("${court.name}") String text) {
            return new CourtSign(text);
        }
    }

    /** The same as StrictSignConfig, with a default. */
    @Configuration
    static class StrictDefaultConfig {

        @Bean
        static PropertySourcesPlaceholderConfigurer configurer() {
            return new PropertySourcesPlaceholderConfigurer();
        }

        @Bean
        CourtSign courtSign(@Value("${court.name:Court 1}") String text) {
            return new CourtSign(text);
        }
    }
}

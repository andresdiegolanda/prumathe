package club.lab08;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

class SpelTest {

    /** The same characters, 20 * 12: one is looked up, the other one is evaluated. */
    @Test
    @Order(1)
    void lookUpOrEvaluate() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            YearlyFee fee = context.getBean(YearlyFee.class);

            System.out.println("With $: " + fee.found);
            System.out.println("With #: " + fee.evaluated);

            assertEquals("20 * 12", fee.found);
            assertEquals("240", fee.evaluated);
        }
    }

    /** An expression reads another bean, by its name. */
    @Test
    @Order(2)
    void readAnotherBean() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            FeeNotice notice = context.getBean(FeeNotice.class);

            System.out.println("Monthly: " + notice.monthly);
            System.out.println("Yearly: " + notice.yearly);
            System.out.println("With a 10% discount: " + notice.discounted);

            assertEquals(20, notice.monthly);
            assertEquals(240, notice.yearly);
            assertEquals(18, notice.discounted);
        }
    }

    /** There is a bean of the class FeeTable, but none is called fees. */
    @Test
    @Order(3)
    void unknownName() {
        BeanCreationException error = assertThrows(BeanCreationException.class,
                () -> new AnnotationConfigApplicationContext(UnknownNameConfig.class));

        System.out.println(reason(error));

        assertTrue(reason(error).contains("'fees' cannot be found"));
    }

    /** Where each name looks: system properties, environment variables, or every source. */
    @Test
    @Order(4)
    void readyNames() {
        System.setProperty("club.season", "winter");
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            Season season = context.getBean(Season.class);

            System.out.println("Season, in systemProperties: " + season.season);
            System.out.println("Courts, in systemProperties: " + season.courtsInSystem);
            System.out.println("Courts, in environment: " + season.courtsInEnvironment);
            System.out.println("City, in systemEnvironment: " + season.city);

            assertEquals("winter", season.season);
            assertNull(season.courtsInSystem);
            assertEquals("3", season.courtsInEnvironment);
            assertEquals("no city", season.city);
        } finally {
            System.clearProperty("club.season");
        }
    }

    /** First ${} is replaced by the text of the property; then the expression is evaluated. */
    @Test
    @Order(5)
    void propertyInside() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            YearlyFee fee = context.getBean(YearlyFee.class);

            System.out.println("With $: " + fee.found);
            System.out.println("With $ inside #: " + fee.both);

            assertEquals("20 * 12", fee.found);
            assertEquals("240", fee.both);
        }
    }

    /** The same property and the same + 1, with two results. */
    @Test
    @Order(6)
    void textOrNumber() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            Courts courts = context.getBean(Courts.class);

            System.out.println("With environment: " + courts.withText);
            System.out.println("With $ inside #: " + courts.withNumber);

            assertEquals("31", courts.withText);
            assertEquals("4", courts.withNumber);
        }
    }

    /** With quotes, Sur is a text. Without them, it is a name to look for. */
    @Test
    @Order(7)
    void quotes() {
        try (var context = new AnnotationConfigApplicationContext(QuotedConfig.class)) {
            System.out.println("With quotes: " + context.getBean("sign"));

            assertEquals("CLUB SUR", context.getBean("sign"));
        }

        BeanCreationException error = assertThrows(BeanCreationException.class,
                () -> new AnnotationConfigApplicationContext(UnquotedConfig.class));

        System.out.println("Without quotes: " + reason(error));

        assertTrue(reason(error).contains("'Sur' cannot be found"));
    }

    /** The first sentence of the innermost message: what the expression did not find. */
    static String reason(Throwable error) {
        while (error.getCause() != null) {
            error = error.getCause();
        }
        String message = error.getMessage();
        int end = message.indexOf(" on object of type");
        return end < 0 ? message : message.substring(0, end);
    }

    @Configuration
    static class UnknownNameConfig {

        @Bean
        FeeTable feeTable() {
            return new FeeTable();
        }

        @Bean
        String notice(@Value("#{fees.monthly}") String monthly) {
            return "Monthly: " + monthly;
        }
    }

    @Configuration
    @PropertySource("classpath:club.properties")
    static class QuotedConfig {

        @Bean
        String sign(@Value("#{'club ${club.name}'.toUpperCase()}") String sign) {
            return sign;
        }
    }

    @Configuration
    @PropertySource("classpath:club.properties")
    static class UnquotedConfig {

        @Bean
        String sign(@Value("#{${club.name}.toUpperCase()}") String sign) {
            return sign;
        }
    }
}

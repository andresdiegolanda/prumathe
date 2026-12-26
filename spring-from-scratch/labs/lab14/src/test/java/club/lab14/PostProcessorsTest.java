package club.lab14;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.config.BeanDefinition;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;
import org.springframework.context.support.PropertySourcesPlaceholderConfigurer;

class PostProcessorsTest {

    /** When a BeanFactoryPostProcessor runs, the beans of the club are still only definitions. */
    @Test
    @Order(1)
    void listDefinitions() {
        List<String> printed = print(() -> start(ClubConfig.class, DefinitionLister.class).close());

        assertEquals(List.of(
                "clubConfig: only a definition",
                "definitionLister: already created",
                "feeService: only a definition",
                "bookingDesk: only a definition",
                "feeService: created",
                "feeService: open()"), printed);
    }

    /** The definition changes before the bean exists, and the bean receives the new value. */
    @Test
    @Order(2)
    void changeDefinition() {
        List<String> printed = print(() -> {
            try (var context = start(ClubConfig.class, AmountChanger.class)) {
                context.getBean(FeeService.class).charge("Ana");
            }
        });

        assertEquals(List.of(
                "definition of feeService: amount = 15",
                "feeService: created",
                "feeService: open()",
                "Ana pays 15"), printed);
    }

    /** One that Spring brings: it replaces the placeholders of the definitions with their properties. */
    @Test
    @Order(3)
    void placeholder() {
        try (var context = new AnnotationConfigApplicationContext()) {
            context.register(ClubConfig.class, ClubProperties.class, PropertySourcesPlaceholderConfigurer.class);
            // This one runs first, and leaves a placeholder in the definition.
            context.addBeanFactoryPostProcessor(factory -> {
                BeanDefinition definition = factory.getBeanDefinition("feeService");
                definition.getPropertyValues().add("amount", "${fee.amount}");
                System.out.println("definition at first: amount = " + amountIn(definition));
                assertEquals("${fee.amount}", amountIn(definition));
            });
            context.refresh();

            BeanDefinition definition = context.getBeanDefinition("feeService");
            System.out.println("definition at the end: amount = " + amountIn(definition));

            assertEquals("15", amountIn(definition));
        }
    }

    /** A BeanPostProcessor receives each bean twice, with its initialization in the middle. */
    @Test
    @Order(4)
    void beforeAndAfter() {
        List<String> printed = print(() -> start(ClubConfig.class, BeanLogger.class).close());

        assertEquals(List.of(
                "before: clubConfig",
                "after: clubConfig",
                "feeService: created",
                "before: feeService",
                "feeService: open()",
                "after: feeService",
                "before: bookingDesk",
                "after: bookingDesk"), printed);
    }

    /** What the method returns is what the container keeps. */
    @Test
    @Order(5)
    void wrapped() {
        List<String> printed = print(() -> {
            try (var context = start(ClubConfig.class, FeeWrapper.class)) {
                FeeService fees = context.getBean(FeeService.class);
                System.out.println("The bean is a " + fees.getClass().getSimpleName());
                fees.charge("Ana");
            }
        });

        assertEquals(List.of(
                "feeService: created",
                "feeService: open()",
                "The bean is a RecordingFeeService",
                "record: charge Ana",
                "Ana pays 10"), printed);
    }

    /** A bean that is asked for too early is created before the BeanPostProcessors are there. */
    @Test
    @Order(6)
    void askedTooEarly() {
        List<String> printed = print(() -> start(ClubConfig.class, BeanLogger.class, EarlyAsker.class).close());

        assertEquals(List.of(
                "feeService: created",
                "feeService: open()",
                "before: bookingDesk",
                "after: bookingDesk"), printed);
    }

    /** To call a method that is not static, the container needs the configuration object too early. */
    @Test
    @Order(7)
    void notStatic() {
        List<String> printed = print(() -> {
            try (var context = start(ListerConfig.class)) {
                System.out.println("its @Value: " + context.getBean(ListerConfig.class).amount());
            }
        });

        assertEquals(List.of(
                "listerConfig: already created",
                "definitionLister: already created",
                "its @Value: null"), printed);
    }

    /** The same configuration with one word more. */
    @Test
    @Order(8)
    void staticMethod() {
        List<String> printed = print(() -> {
            try (var context = new AnnotationConfigApplicationContext()) {
                context.registerBean("listerConfig", StaticListerConfig.class);
                context.refresh();
                System.out.println("its @Value: " + context.getBean(StaticListerConfig.class).amount);
            }
        });

        assertEquals(List.of(
                "listerConfig: only a definition",
                "definitionLister: already created",
                "its @Value: 15"), printed);
    }

    @Configuration
    @PropertySource("classpath:club.properties")
    static class StaticListerConfig {

        @Value("${fee.amount}")
        Integer amount;

        @Bean
        static DefinitionLister definitionLister() {
            return new DefinitionLister();
        }
    }

    @Configuration
    @PropertySource("classpath:club.properties")
    static class ClubProperties {
    }

    /** A container with the configuration and the post processors of the experiment: each class is a bean. */
    private static AnnotationConfigApplicationContext start(Class<?>... classes) {
        return new AnnotationConfigApplicationContext(classes);
    }

    private static String amountIn(BeanDefinition definition) {
        return String.valueOf(definition.getPropertyValues().get("amount"));
    }

    /** Runs an action, shows what it prints, and returns those lines so that they can be checked. */
    private static List<String> print(Runnable action) {
        PrintStream terminal = System.out;
        ByteArrayOutputStream copy = new ByteArrayOutputStream();
        System.setOut(new PrintStream(copy, true));
        try {
            action.run();
        } finally {
            System.setOut(terminal);
            System.out.print(copy);
        }
        return copy.toString().lines().toList();
    }
}

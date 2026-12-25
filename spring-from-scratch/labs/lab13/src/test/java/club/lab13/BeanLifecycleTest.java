package club.lab13;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.io.ByteArrayOutputStream;
import java.io.OutputStream;
import java.io.PrintStream;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

class BeanLifecycleTest {

    /** First all the definitions; then the beans, and each one is finished before the next one. */
    @Test
    @Order(1)
    void definitionsFirst() {
        List<String> lines = printedBy(() -> new AnnotationConfigApplicationContext(CourtsConfig.class).close());

        assertEquals(List.of(
                "definition of court1? true, object? false",
                "definition of court2? true, object? false",
                "court 1: constructor",
                "court 1: init",
                "court 2: constructor",
                "court 2: init"), lines);
    }

    /** One bean: instantiated, injected, initialized. Good for three breakpoints in FeeService. */
    @Test
    @Order(2)
    void createdInOrder() {
        List<String> lines = printedBy(() -> {
            var context = new AnnotationConfigApplicationContext(ClubConfig.class);
            assertSame(context.getBean(MemberRepository.class), context.getBean(FeeService.class).members());
        });

        assertEquals(List.of(
                "constructor: members received? false",
                "setter: members received? true",
                "init: 40 to collect"), lines);
    }

    /** The init method finds a problem: the bean is not finished, and the context does not start. */
    @Test
    @Order(3)
    void failsInInit() {
        List<String> lines = printedBy(() -> {
            BeanCreationException failure = assertThrows(BeanCreationException.class,
                    () -> new AnnotationConfigApplicationContext(NoMembersConfig.class));
            System.out.println("bean that failed: " + failure.getBeanName());
            System.out.println("reason: " + failure.getMostSpecificCause().getMessage());
        });

        assertEquals(List.of(
                "constructor: members received? false",
                "setter: members received? true",
                "bean that failed: feeService",
                "reason: there are no members to collect from"), lines);
    }

    /** The three ways to be told, in the same bean: the order is always this one. */
    @Test
    @Order(4)
    void threeWays() {
        List<String> lines = printedBy(() -> new AnnotationConfigApplicationContext(LightsConfig.class).close());

        assertEquals(List.of(
                "init 1: @PostConstruct",
                "init 2: afterPropertiesSet",
                "init 3: initMethod",
                "destroy 1: @PreDestroy",
                "destroy 2: destroy",
                "destroy 3: destroyMethod"), lines);
    }

    /** The whole life of one bean, with the two post processors watching. */
    @Test
    @Order(5)
    void wholeLine() {
        List<String> lines = printedBy(() -> {
            var context = new AnnotationConfigApplicationContext(PostProcessorsConfig.class, ClubConfig.class);
            System.out.println("-- the context is ready");
            context.getBean(FeeService.class).due();
            System.out.println("-- the context closes");
            context.close();
        });

        assertEquals(List.of(
                "definition of feeService? true, object? false",
                "constructor: members received? false",
                "setter: members received? true",
                "post processor: before init",
                "init: 40 to collect",
                "post processor: after init",
                "-- the context is ready",
                "in use: 40 to collect",
                "-- the context closes",
                "destroy: accounts closed"), lines);
    }

    @Configuration
    static class CourtsConfig {

        @Bean
        static DefinitionReader definitionReader() {
            return new DefinitionReader("court1", "court2");
        }

        @Bean(initMethod = "open")
        Court court1() {
            return new Court("court 1");
        }

        @Bean(initMethod = "open")
        Court court2() {
            return new Court("court 2");
        }
    }

    @Configuration
    static class NoMembersConfig {

        @Bean
        MemberRepository memberRepository() {
            return new MemberRepository();
        }

        @Bean(initMethod = "prepare", destroyMethod = "finish")
        FeeService feeService() {
            return new FeeService();
        }
    }

    @Configuration
    static class LightsConfig {

        @Bean(initMethod = "configuredInit", destroyMethod = "configuredDestroy")
        CourtLights courtLights() {
            return new CourtLights();
        }
    }

    /** Runs something and returns the lines that it prints, which also go to the terminal. */
    private static List<String> printedBy(Runnable action) {
        PrintStream terminal = System.out;
        ByteArrayOutputStream copy = new ByteArrayOutputStream();
        System.setOut(new PrintStream(new OutputStream() {
            @Override
            public void write(int b) {
                terminal.write(b);
                copy.write(b);
            }
        }, true));
        try {
            action.run();
        } finally {
            System.setOut(terminal);
        }
        return copy.toString().lines().toList();
    }
}

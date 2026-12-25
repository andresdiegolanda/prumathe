package club.lab12;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.file.Path;
import java.util.List;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Scope;

class LifecycleCallbacksTest {

    /** In the constructor the field is still null. In the method with @PostConstruct it is not. */
    @Test
    @Order(1)
    void nullThenReady() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            BookingBoard board = context.getBean(BookingBoard.class);

            System.out.println("On the board: " + board.size() + " bookings");

            assertEquals(2, board.size());
        }
    }

    /** The same work in the constructor: the bean cannot be created, and the container does not start. */
    @Test
    @Order(2)
    void loadInConstructor() {
        var failure = assertThrows(BeanCreationException.class,
                () -> new AnnotationConfigApplicationContext(HastyConfig.class));
        Throwable cause = failure.getMostSpecificCause();

        System.out.println("Bean that failed: " + failure.getBeanName());
        System.out.println("Cause: " + cause.getClass().getSimpleName());

        assertEquals("hastyBoard", failure.getBeanName());
        assertEquals(NullPointerException.class, cause.getClass());
    }

    /** close() gives the second notice, once, even if somebody closes again. */
    @Test
    @Order(3)
    void closeContext() {
        var context = new AnnotationConfigApplicationContext(ClubConfig.class);
        BookingBoard board = context.getBean(BookingBoard.class);
        BookingRepository repository = context.getBean(BookingRepository.class);
        board.add(new Booking("Court 3", "Carla"));

        System.out.println("Closing");
        context.close();
        context.close();
        System.out.println("Times that save() ran: " + board.saves());

        assertEquals(1, board.saves());
        assertEquals(3, repository.findToday().size());
    }

    /** A whole program, in its own JVM: the hook closes the context when the JVM ends. */
    @Test
    @Order(4)
    void programWithHook() throws Exception {
        List<String> lines = runProgram(ClubApp.class);

        lines.forEach(System.out::println);

        assertEquals(List.of("main ends", "save(): 3 bookings saved"), lines.subList(lines.size() - 2, lines.size()));
    }

    /** The same program without the hook: nobody closes the context. */
    @Test
    @Order(4)
    void programWithoutHook() throws Exception {
        List<String> lines = runProgram(AppWithoutHook.class);

        lines.forEach(System.out::println);

        assertEquals("main ends", lines.get(lines.size() - 1));
    }

    /** A class without annotations: the recipe says which methods to call. */
    @Test
    @Order(5)
    void methodsInTheRecipe() {
        var context = new AnnotationConfigApplicationContext(LightsConfig.class);
        CourtLights lights = context.getBean(CourtLights.class);
        assertTrue(lights.areOn());

        System.out.println("Closing");
        context.close();
        System.out.println("Still on? " + lights.areOn());

        assertFalse(lights.areOn());
    }

    /** Without destroyMethod nobody calls turnOff(): Spring does not know that name. */
    @Test
    @Order(5)
    void withoutDestroyMethod() {
        var context = new AnnotationConfigApplicationContext(ForgottenLightsConfig.class);
        CourtLights lights = context.getBean(CourtLights.class);

        System.out.println("Closing");
        context.close();
        System.out.println("Still on? " + lights.areOn());

        assertTrue(lights.areOn());
    }

    /** With a public method called close(), a plain @Bean is enough: Spring looks for that name. */
    @Test
    @Order(6)
    void closeIsFound() {
        var context = new AnnotationConfigApplicationContext(GateConfig.class);
        Gate gate = context.getBean(Gate.class);

        System.out.println("Closing");
        context.close();

        assertTrue(gate.closed);
    }

    /** With scope prototype, each object receives the first notice, and none receives the second. */
    @Test
    @Order(7)
    void prototypeBoards() {
        var context = new AnnotationConfigApplicationContext(PrototypeConfig.class);
        BookingBoard first = context.getBean(BookingBoard.class);
        BookingBoard second = context.getBean(BookingBoard.class);

        System.out.println("Closing");
        context.close();
        System.out.println("Times that save() ran: " + (first.saves() + second.saves()));

        assertNotSame(first, second);
        assertEquals(2, first.size());
        assertEquals(2, second.size());
        assertEquals(0, first.saves() + second.saves());
    }

    /** Runs a main in another JVM and returns the lines that it printed. */
    private static List<String> runProgram(Class<?> program) throws Exception {
        String java = Path.of(System.getProperty("java.home"), "bin", "java").toString();
        Process process = new ProcessBuilder(java, "-cp", System.getProperty("java.class.path"), program.getName())
                .redirectError(ProcessBuilder.Redirect.INHERIT)
                .start();
        List<String> lines = new String(process.getInputStream().readAllBytes()).lines().toList();
        assertEquals(0, process.waitFor());
        return lines;
    }

    static class AppWithoutHook {

        public static void main(String[] args) {
            var context = new AnnotationConfigApplicationContext(ClubConfig.class);

            context.getBean(BookingBoard.class).add(new Booking("Court 3", "Carla"));
            System.out.println("main ends");
        }
    }

    /** It wants to work too soon: the field arrives after the constructor. */
    static class HastyBoard {

        @Autowired
        private BookingRepository repository;

        private final List<Booking> today;

        HastyBoard() {
            today = repository.findToday();
        }
    }

    @Configuration
    static class HastyConfig {

        @Bean
        BookingRepository bookingRepository() {
            return new BookingRepository();
        }

        @Bean
        HastyBoard hastyBoard() {
            return new HastyBoard();
        }
    }

    @Configuration
    static class ForgottenLightsConfig {

        @Bean(initMethod = "turnOn")
        CourtLights courtLights() {
            return new CourtLights();
        }
    }

    /** The gate of the club. It has no annotations and implements nothing. */
    public static class Gate {

        private boolean closed;

        public void close() {
            closed = true;
            System.out.println("close(): gate closed");
        }
    }

    @Configuration
    static class GateConfig {

        @Bean
        Gate gate() {
            return new Gate();
        }
    }

    @Configuration
    static class PrototypeConfig {

        @Bean
        BookingRepository bookingRepository() {
            return new BookingRepository();
        }

        @Bean
        @Scope("prototype")
        BookingBoard bookingBoard() {
            return new BookingBoard();
        }
    }
}

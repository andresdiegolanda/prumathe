package club.lab12;

import org.springframework.context.annotation.AnnotationConfigApplicationContext;

/** A program that starts the container, works, and ends without calling close(). */
public class ClubApp {

    public static void main(String[] args) {
        var context = new AnnotationConfigApplicationContext(ClubConfig.class);
        context.registerShutdownHook();

        context.getBean(BookingBoard.class).add(new Booking("Court 3", "Carla"));
        System.out.println("main ends");
    }
}

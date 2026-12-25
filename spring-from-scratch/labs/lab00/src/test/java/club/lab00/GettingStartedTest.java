package club.lab00;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringBootVersion;
import org.springframework.core.SpringVersion;

class GettingStartedTest {

    /** The course runs on these three versions. If yours differ, this test says which one. */
    @Test
    @Order(1)
    void versions() {
        int java = Runtime.version().feature();
        System.out.println("Java " + java);
        System.out.println("Spring Boot " + SpringBootVersion.getVersion());
        System.out.println("Spring Framework " + SpringVersion.getVersion());

        assertEquals(17, java, "The course uses JDK 17");
        assertEquals("2.5.15", SpringBootVersion.getVersion());
        assertEquals("5.3.27", SpringVersion.getVersion());
    }

    /** An experiment: it does something, prints what happened and checks the same thing. */
    @Test
    @Order(2)
    void firstTest() {
        Fee fee = new Fee("Ana", 30);
        System.out.println(fee.member() + " pays " + fee.amount());

        assertEquals("Ana", fee.member());
        assertEquals(30, fee.amount());
    }

    /** Run it with the debugger and a breakpoint in Treasury: total grows 0, 30, 50. */
    @Test
    @Order(3)
    void breakpoint() {
        List<Fee> fees = List.of(new Fee("Ana", 30), new Fee("Bruno", 20), new Fee("Carla", 25));

        int total = new Treasury().total(fees);

        System.out.println("Total of the month: " + total);
        assertEquals(75, total);
    }

    /** What the debugger shows before the third fee is added: the total of the first two. */
    @Test
    @Order(4)
    void beforeTheThirdFee() {
        List<Fee> firstTwo = List.of(new Fee("Ana", 30), new Fee("Bruno", 20));

        int total = new Treasury().total(firstTwo);

        System.out.println("Total before Carla: " + total);
        assertEquals(50, total);
    }
}

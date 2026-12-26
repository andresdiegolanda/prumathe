package club.lab19;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import club.lab19.bookings.BookingService;
import club.lab19.fees.FeeService;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

class PointcutsTest {

    /** Any return type, any class, any parameters: only the name chooses. */
    @Test
    @Order(1)
    void byName() {
        var reached = Reach.of("execution(* pay(..))");

        assertEquals(List.of("FeeService.pay(String)", "FeeService.pay(String, int)"), reached.methods());
    }

    /** An asterisk inside a name: whatever starts with p. */
    @Test
    void byPrefix() {
        var reached = Reach.of("execution(* p*(..))");

        assertEquals(List.of("FeeService.pay(String)", "FeeService.pay(String, int)", "FeeReport.print()"), reached.methods());
    }

    /** Now the name is free, and the return type chooses. */
    @Test
    @Order(2)
    void byReturnType() {
        var reached = Reach.of("execution(void *(..))");

        assertEquals(List.of("FeeService.pay(String)", "FeeService.pay(String, int)", "FeeService.closeYear()",
                "BookingService.book(String)", "BookingService.cancel(int)"), reached.methods());
    }

    /** No parameters, and exactly one. */
    @Test
    @Order(3)
    void byParameters() {
        var none = Reach.of("execution(* *())");
        var one = Reach.of("execution(* *(*))");

        assertEquals(List.of("FeeService.closeYear()", "FeeReport.print()", "FeeReport.total()"), none.methods());
        assertEquals(List.of("FeeService.pay(String)", "FeeService.debtOf(String)",
                "BookingService.book(String)", "BookingService.cancel(int)"), one.methods());
        assertTrue(none.proxies().contains("clubConfig")); // its @Bean methods have no parameters either
    }

    /** The first one is a String, and after it whatever there is. */
    @Test
    void firstIsString() {
        var reached = Reach.of("execution(* *(String, ..))");

        assertEquals(List.of("FeeService.pay(String)", "FeeService.pay(String, int)", "FeeService.debtOf(String)",
                "BookingService.book(String)"), reached.methods());
    }

    /** Any class of one package, and any of its methods. */
    @Test
    @Order(4)
    void onePackage() {
        var reached = Reach.of("execution(* club.lab19.fees.*.*(..))");
        System.out.println("Beans with a proxy: " + reached.proxies());

        assertEquals(List.of("FeeService.pay(String)", "FeeService.pay(String, int)", "FeeService.debtOf(String)",
                "FeeService.closeYear()"), reached.methods());
        assertEquals(List.of("feeService"), reached.proxies());
    }

    /** With two dots, also the packages inside it. */
    @Test
    void withPackagesInside() {
        var reached = Reach.of("execution(* club.lab19.fees..*.*(..))");
        System.out.println("Beans with a proxy: " + reached.proxies());

        assertEquals(List.of("FeeService.pay(String)", "FeeService.pay(String, int)", "FeeService.debtOf(String)",
                "FeeService.closeYear()", "FeeReport.print()", "FeeReport.total()"), reached.methods());
        assertEquals(List.of("feeService", "feeReport"), reached.proxies());
    }

    /** The signature does not matter: the method has the annotation, or it does not. */
    @Test
    @Order(5)
    void byAnnotation() {
        var reached = Reach.of("@annotation(club.lab19.Audited)");

        assertEquals(List.of("FeeService.pay(String, int)", "BookingService.cancel(int)"), reached.methods());
    }

    /** The beans whose name ends in Service, except for the methods named pay. */
    @Test
    @Order(6)
    void byBeanName() {
        var reached = Reach.of("bean(*Service) && !execution(* pay(..))");

        assertEquals(List.of("FeeService.debtOf(String)", "FeeService.closeYear()",
                "BookingService.book(String)", "BookingService.cancel(int)"), reached.methods());
    }

    /** Two pointcuts with a name, in an aspect: the advice asks for both at once. */
    @Test
    @Order(7)
    void namedPointcuts() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class, AuditAspect.class)) {
            FeeService fees = context.getBean(FeeService.class);
            BookingService bookings = context.getBean(BookingService.class);
            AuditAspect audit = context.getBean(AuditAspect.class);

            System.out.println("pay(Ana)");
            fees.pay("Ana");
            int afterFirst = audit.notes();
            System.out.println("pay(Ana, 50)");
            fees.pay("Ana", 50);
            int afterSecond = audit.notes();
            System.out.println("cancel(7)");
            bookings.cancel(7);
            int afterThird = audit.notes();

            assertEquals(List.of(0, 1, 1), List.of(afterFirst, afterSecond, afterThird));
        }
    }

    /** The same two names, used from outside the aspect: it is enough with one of them. */
    @Test
    void oneOrTheOther() {
        var reached = Reach.of("club.lab19.AuditAspect.inFees() || club.lab19.AuditAspect.audited()");

        assertEquals(List.of("FeeService.pay(String)", "FeeService.pay(String, int)", "FeeService.debtOf(String)",
                "FeeService.closeYear()", "FeeReport.print()", "FeeReport.total()", "BookingService.cancel(int)"), reached.methods());
    }

    /** A mistake in the name of a method, and another one in the name of a class. */
    @Test
    @Order(8)
    void mistakes() {
        var typo = Reach.of("execution(* pya(..))");
        var error = assertThrows(BeanCreationException.class, () -> Reach.of("execution(* FeeService.*(..))"));
        String cause = error.getMostSpecificCause().getMessage();
        System.out.println("execution(* FeeService.*(..))");
        System.out.println("  " + cause);

        assertEquals(List.of(), typo.methods());
        assertTrue(cause.contains("no match for this type name: FeeService"));
    }
}

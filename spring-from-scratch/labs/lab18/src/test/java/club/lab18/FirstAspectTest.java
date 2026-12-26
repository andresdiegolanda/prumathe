package club.lab18;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.List;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.aop.config.AopConfigUtils;
import org.springframework.aop.support.AopUtils;
import org.springframework.beans.factory.config.BeanPostProcessor;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Import;

class FirstAspectTest {

    /** The aspect runs before the method, and the service knows nothing about it. */
    @Test
    @Order(1)
    void aspectApplied() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            FeeService fees = context.getBean(FeeService.class);

            List<String> printed = print(() -> fees.pay("Ana"));

            assertEquals(List.of("aspect: before pay", "paid: Ana"), printed);
        }
    }

    /** Only the bean that the pointcut reaches has a proxy in front of it. */
    @Test
    @Order(2)
    void whoHasProxy() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            Object fees = context.getBean("feeService");
            Object desk = context.getBean("bookingDesk");

            System.out.println("feeService has a proxy? " + AopUtils.isAopProxy(fees));
            System.out.println("bookingDesk has a proxy? " + AopUtils.isAopProxy(desk));

            assertTrue(AopUtils.isJdkDynamicProxy(fees));
            assertFalse(AopUtils.isAopProxy(desk));
            // What puts the proxies: a post processor that @EnableAspectJAutoProxy registered.
            assertTrue(context.getBean(AopConfigUtils.AUTO_PROXY_CREATOR_BEAN_NAME) instanceof BeanPostProcessor);
        }
    }

    /** The same beans without @EnableAspectJAutoProxy: the aspect is there, and nobody applies it. */
    @Test
    @Order(3)
    void notEnabled() {
        try (var context = new AnnotationConfigApplicationContext(NotEnabledConfig.class)) {
            FeeService fees = context.getBean(FeeService.class);
            int aspects = context.getBeansOfType(CallLog.class).size();

            System.out.println("Beans of type CallLog: " + aspects);
            System.out.println("feeService has a proxy? " + AopUtils.isAopProxy(fees));
            List<String> printed = print(() -> fees.pay("Ana"));

            assertEquals(1, aspects);
            assertFalse(AopUtils.isAopProxy(fees));
            assertFalse(context.containsBean(AopConfigUtils.AUTO_PROXY_CREATOR_BEAN_NAME));
            assertEquals(List.of("paid: Ana"), printed);
        }
    }

    /** ForgottenLog, below, has @Aspect and no @Component: the scan passes it by. */
    @Test
    @Order(4)
    void onlyAspect() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            int found = context.getBeansOfType(CallLog.class).size();
            int forgotten = context.getBeansOfType(ForgottenLog.class).size();

            System.out.println("Beans of type CallLog: " + found);
            System.out.println("Beans of type ForgottenLog: " + forgotten);
            List<String> printed = print(() -> context.getBean(FeeService.class).pay("Ana"));

            assertEquals(1, found);
            assertEquals(0, forgotten);
            assertEquals(List.of("aspect: before pay", "paid: Ana"), printed);
        }
    }

    /** The same class twice: an object created with new, and the bean of the container. */
    @Test
    @Order(5)
    void createdWithNew() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            FeeService mine = new ClubFeeService();
            FeeService bean = context.getBean(FeeService.class);

            List<String> printed = print(() -> {
                mine.pay("Ana");
                bean.pay("Bruno");
            });

            assertEquals(List.of("paid: Ana", "aspect: before pay", "paid: Bruno"), printed);
        }
    }

    /** Three payments on the bean, and the aspect sees one: payBoth calls pay on "this". */
    @Test
    @Order(6)
    void internalCall() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            FeeService fees = context.getBean(FeeService.class);

            List<String> printed = print(() -> {
                fees.pay("Ana");
                fees.payBoth("Bruno", "Carla");
            });

            assertTrue(AopUtils.isAopProxy(fees));
            assertEquals(List.of("aspect: before pay", "paid: Ana", "paid: Bruno", "paid: Carla"), printed);
        }
    }

    /** The beans of ClubConfig, named one by one, and no @EnableAspectJAutoProxy. */
    @Import({ClubFeeService.class, BookingDesk.class, CallLog.class})
    static class NotEnabledConfig {
    }

    /** It is in the package that ClubConfig scans, but it only has @Aspect. */
    @Aspect
    static class ForgottenLog {

        @Before("execution(* pay(..))")
        public void write() {
            System.out.println("forgotten: before pay");
        }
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
        }
        System.out.print(copy);
        return copy.toString().lines().toList();
    }
}

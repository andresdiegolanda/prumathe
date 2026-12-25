package club.lab15;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.aop.framework.AopConfigException;
import org.springframework.aop.framework.ProxyFactory;
import org.springframework.aop.support.AopUtils;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.beans.factory.NoSuchBeanDefinitionException;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

class ProxiesTest {

    /** The same method, called on the real object and on the proxy in front of it. */
    @Test
    @Order(1)
    void byHand() {
        FeeService real = new ClubFeeService();
        ProxyFactory factory = new ProxyFactory(real);
        factory.addAdvice(new CallLogger());
        FeeService proxy = (FeeService) factory.getProxy();

        List<String> printed = print(() -> {
            real.pay("Ana");
            proxy.pay("Bruno");
        });

        assertEquals(List.of("paid: Ana", "proxy: pay", "paid: Bruno"), printed);
    }

    /** The bean has an interface: the proxy implements it, and is not a ClubFeeService. */
    @Test
    @Order(2)
    void jdkProxy() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            Object fees = context.getBean("feeService");

            System.out.println("Kind: " + kindOf(fees));
            System.out.println("Is it a FeeService? " + (fees instanceof FeeService));
            System.out.println("Is it a ClubFeeService? " + (fees instanceof ClubFeeService));

            assertEquals("JDK dynamic proxy", kindOf(fees));
            assertTrue(fees.getClass().getSimpleName().startsWith("$Proxy"));
            assertTrue(fees instanceof FeeService);
            assertFalse(fees instanceof ClubFeeService);
            assertThrows(NoSuchBeanDefinitionException.class, () -> context.getBean(ClubFeeService.class));
        }
    }

    /** The bean has no interface: the proxy is a subclass of its class. */
    @Test
    @Order(3)
    void cglibProxy() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            Object desk = context.getBean("bookingDesk");

            System.out.println("Kind: " + kindOf(desk));
            System.out.println("Its class extends: " + desk.getClass().getSuperclass().getSimpleName());

            assertEquals("CGLIB proxy", kindOf(desk));
            assertTrue(desk.getClass().getSimpleName().startsWith("BookingDesk$$EnhancerBySpringCGLIB$$"));
            assertSame(BookingDesk.class, desk.getClass().getSuperclass());
        }
    }

    /** The bean has an interface, but proxyTargetClass asks for a subclass. */
    @Test
    @Order(4)
    void forcedCglib() {
        try (var context = new AnnotationConfigApplicationContext(SubclassConfig.class)) {
            Object fees = context.getBean("feeService");

            System.out.println("Kind: " + kindOf(fees));
            System.out.println("Is it a FeeService? " + (fees instanceof FeeService));
            System.out.println("Is it a ClubFeeService? " + (fees instanceof ClubFeeService));

            assertEquals("CGLIB proxy", kindOf(fees));
            assertTrue(fees instanceof FeeService);
            assertSame(fees, context.getBean(ClubFeeService.class));
        }
    }

    /** Two methods with the same body. The subclass cannot override the final one. */
    @Test
    @Order(5)
    void finalMethod() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            BookingDesk desk = context.getBean(BookingDesk.class);

            List<String> printed = print(() -> {
                System.out.println("court() = " + desk.court());
                System.out.println("finalCourt() = " + desk.finalCourt());
            });

            assertEquals(List.of("proxy: court", "court() = court 1", "finalCourt() = null"), printed);
        }
    }

    /** payBoth calls pay on "this": the proxy sees one call, not three. */
    @Test
    @Order(6)
    void selfCall() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            FeeService fees = context.getBean(FeeService.class);

            List<String> printed = print(() -> fees.payBoth("Ana", "Bruno"));

            assertEquals(List.of("proxy: payBoth", "paid: Ana", "paid: Bruno"), printed);
        }
    }

    /** The same two payments, asked for by another bean: each one goes through the proxy. */
    @Test
    @Order(7)
    void anotherBean() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class)) {
            FeeCollector collector = context.getBean(FeeCollector.class);

            List<String> printed = print(() -> collector.collect("Ana", "Bruno"));

            assertEquals(List.of("proxy: pay", "paid: Ana", "proxy: pay", "paid: Bruno"), printed);
        }
    }

    /** A final class cannot have a subclass: there is no proxy, and the context does not start. */
    @Test
    @Order(8)
    void finalClass() {
        BeanCreationException failure = assertThrows(BeanCreationException.class,
                () -> new AnnotationConfigApplicationContext(FinalClassConfig.class));

        System.out.println("The context failed at: " + failure.getBeanName());
        System.out.println("Cause: " + failure.getCause().getClass().getSimpleName());

        assertEquals("lockedDesk", failure.getBeanName());
        assertSame(AopConfigException.class, failure.getCause().getClass());
    }

    @Configuration
    static class SubclassConfig {

        @Bean
        static ProxyingPostProcessor proxyingPostProcessor() {
            return new ProxyingPostProcessor(true, "feeService");
        }

        @Bean
        FeeService feeService() {
            return new ClubFeeService();
        }
    }

    @Configuration
    static class FinalClassConfig {

        @Bean
        static ProxyingPostProcessor proxyingPostProcessor() {
            return new ProxyingPostProcessor(false, "lockedDesk");
        }

        @Bean
        LockedDesk lockedDesk() {
            return new LockedDesk();
        }
    }

    static final class LockedDesk {
    }

    private static String kindOf(Object bean) {
        if (AopUtils.isJdkDynamicProxy(bean)) {
            return "JDK dynamic proxy";
        }
        return AopUtils.isCglibProxy(bean) ? "CGLIB proxy" : "no proxy";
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

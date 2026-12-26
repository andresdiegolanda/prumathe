package club.lab32;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import club.lab32.app.ClubApplication;
import club.lab32.app.fees.FeeService;
import club.lab32.byhand.HandMadeConfig;
import club.lab32.start.MovedApplication;
import com.zaxxer.hikari.HikariDataSource;
import java.lang.annotation.Annotation;
import javax.sql.DataSource;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.aop.support.AopUtils;
import org.springframework.beans.factory.NoSuchBeanDefinitionException;
import org.springframework.beans.factory.UnsatisfiedDependencyException;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.SpringBootConfiguration;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

class WhyBootTest {

    /** Without Boot: each piece that FeeService needs is in HandMadeConfig. */
    @Test
    @Order(1)
    void byHand() {
        try (var context = new AnnotationConfigApplicationContext(HandMadeConfig.class)) {
            show(context);

            assertEquals("the club", whoDeclared(context, "dataSource"));
            assertEquals("the club", whoDeclared(context, "jdbcTemplate"));
            assertEquals("the club", whoDeclared(context, "transactionManager"));
            checkService(context);
        }
    }

    /** With Boot: the same service and the same kind of context, and nobody wrote the other pieces. */
    @Test
    @Order(2)
    void withBoot() {
        try (var context = SpringApplication.run(ClubApplication.class)) {
            DataSource dataSource = context.getBean(DataSource.class);
            show(context);

            assertEquals("Spring Boot", whoDeclared(context, "dataSource"));
            assertEquals("Spring Boot", whoDeclared(context, "jdbcTemplate"));
            assertEquals("Spring Boot", whoDeclared(context, "transactionManager"));
            assertTrue(dataSource instanceof HikariDataSource);
            checkService(context);
        }
    }

    /** What is written on top of @SpringBootApplication, in the code of Boot. */
    @Test
    @Order(3)
    void threeInOne() {
        System.out.println("On top of @SpringBootApplication:");
        System.out.println("@SpringBootConfiguration? " + hasOnTop(SpringBootApplication.class, SpringBootConfiguration.class));
        System.out.println("@EnableAutoConfiguration? " + hasOnTop(SpringBootApplication.class, EnableAutoConfiguration.class));
        System.out.println("@ComponentScan? " + hasOnTop(SpringBootApplication.class, ComponentScan.class));
        System.out.println("@Configuration? " + hasOnTop(SpringBootApplication.class, Configuration.class));
        System.out.println("On top of @SpringBootConfiguration:");
        System.out.println("@Configuration? " + hasOnTop(SpringBootConfiguration.class, Configuration.class));

        assertTrue(hasOnTop(SpringBootApplication.class, SpringBootConfiguration.class));
        assertTrue(hasOnTop(SpringBootApplication.class, EnableAutoConfiguration.class));
        assertTrue(hasOnTop(SpringBootApplication.class, ComponentScan.class));
        assertFalse(hasOnTop(SpringBootApplication.class, Configuration.class));
        assertTrue(hasOnTop(SpringBootConfiguration.class, Configuration.class));
    }

    /** Two of the three: FeeService is found, and what it needs is not there. */
    @Test
    @Order(4)
    void withoutAutoConfiguration() {
        var failure = assertThrows(UnsatisfiedDependencyException.class, () -> SpringApplication.run(TwoOfThree.class));
        var reason = (NoSuchBeanDefinitionException) failure.getMostSpecificCause();

        System.out.println("It does not start: " + reason.getClass().getSimpleName());
        System.out.println("Asked for by: " + failure.getBeanName());
        System.out.println("Missing: " + reason.getBeanType().getSimpleName());

        assertEquals("feeService", failure.getBeanName());
        assertEquals("JdbcTemplate", reason.getBeanType().getSimpleName());
    }

    /** The three written one by one do the same as @SpringBootApplication. */
    @Test
    @Order(4)
    void threeAnnotations() {
        try (var context = SpringApplication.run(AllThree.class)) {
            System.out.println(context.getBean(FeeService.class).report());

            assertEquals("Spring Boot", whoDeclared(context, "jdbcTemplate"));
            checkService(context);
        }
    }

    /** The main class in another package: what Boot declares is there, and what the club wrote is not. */
    @Test
    @Order(5)
    void movedApplication() {
        try (var context = SpringApplication.run(MovedApplication.class)) {
            System.out.println("Is there a jdbcTemplate? " + context.containsBean("jdbcTemplate"));
            System.out.println("Is there a feeService? " + context.containsBean("feeService"));

            assertTrue(context.containsBean("jdbcTemplate"));
            assertFalse(context.containsBean("feeService"));
        }
    }

    /** The same place, but now the annotation says from which package to scan. */
    @Test
    @Order(5)
    void movedWithPackage() {
        try (var context = SpringApplication.run(MovedWithPackage.class)) {
            System.out.println("Is there a jdbcTemplate? " + context.containsBean("jdbcTemplate"));
            System.out.println("Is there a feeService? " + context.containsBean("feeService"));

            assertTrue(context.containsBean("jdbcTemplate"));
            assertTrue(context.containsBean("feeService"));
        }
    }

    @SpringBootConfiguration
    @ComponentScan(basePackages = "club.lab32.app.fees")
    static class TwoOfThree {
    }

    @SpringBootConfiguration
    @EnableAutoConfiguration
    @ComponentScan(basePackages = "club.lab32.app.fees")
    static class AllThree {
    }

    @SpringBootApplication(scanBasePackages = "club.lab32.app")
    static class MovedWithPackage {
    }

    /** The same questions to both contexts: which class it is, what the service answers, who declared each piece. */
    static void show(ConfigurableApplicationContext context) {
        System.out.println("Context: " + context.getClass().getSimpleName());
        System.out.println(context.getBean(FeeService.class).report());
        for (String bean : new String[] {"dataSource", "jdbcTemplate", "transactionManager"}) {
            System.out.println(bean + ", declared by: " + whoDeclared(context, bean));
        }
        System.out.println("Is feeService behind a proxy? " + AopUtils.isAopProxy(context.getBean(FeeService.class)));
    }

    /** The configuration class of a @Bean method: if it is from a package of Boot, nobody in the club wrote it. */
    static String whoDeclared(ConfigurableApplicationContext context, String bean) {
        String configuration = context.getBeanFactory().getBeanDefinition(bean).getFactoryBeanName();
        return configuration.startsWith("org.springframework.boot.") ? "Spring Boot" : "the club";
    }

    static void checkService(ConfigurableApplicationContext context) {
        FeeService service = context.getBean(FeeService.class);
        assertEquals(AnnotationConfigApplicationContext.class, context.getClass());
        assertTrue(AopUtils.isAopProxy(service));
        assertEquals("Club Norte, unpaid fees: 3", service.report());
        service.pay(1);
        assertEquals("Club Norte, unpaid fees: 2", service.report());
    }

    static boolean hasOnTop(Class<?> annotation, Class<? extends Annotation> other) {
        return annotation.isAnnotationPresent(other);
    }
}

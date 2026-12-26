package club.lab23;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.context.ApplicationContext;
import org.springframework.core.NestedExceptionUtils;
import org.springframework.test.annotation.DirtiesContext.HierarchyMode;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestContextManager;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

/** Asks for the context of the small classes at the end, as Spring does when JUnit runs a test class. */
class WhichContextTest {

    /** The same as running the tests with -Dspring.profiles.active=prod. */
    @Test
    @Order(3)
    void profileFromOutside() {
        System.setProperty("spring.profiles.active", "prod");
        try {
            String with = newContextOf(WithDev.class).getBean(FeeService.class).charge("Ana");
            String without = newContextOf(WithoutProfile.class).getBean(FeeService.class).charge("Ana");

            System.out.println("With @ActiveProfiles(\"dev\"): " + with);
            System.out.println("Without the annotation: " + without);

            assertEquals("practice: Ana pays 20 EUR", with);
            assertEquals("card: Ana pays 20 EUR", without);
        } finally {
            System.clearProperty("spring.profiles.active");
        }
    }

    /** Spring keeps one context for each combination of configuration, profiles and properties. */
    @Test
    @Order(7)
    void oneContextEach() {
        ApplicationContext dev = contextOf(WithDev.class);
        ApplicationContext alsoDev = contextOf(AlsoWithDev.class);
        ApplicationContext prod = contextOf(WithProd.class);
        ApplicationContext anotherFee = contextOf(WithDevAndAnotherFee.class);

        System.out.println("The same annotations: same context? " + (alsoDev == dev));
        System.out.println("Another profile: same context? " + (prod == dev));
        System.out.println("Another property: same context? " + (anotherFee == dev));

        assertSame(dev, alsoDev);
        assertNotSame(dev, prod);
        assertNotSame(dev, anotherFee);
    }

    /** Nobody chose a profile: there is no gateway, and the context does not start. */
    @Test
    void noProfile() {
        var problem = assertThrows(IllegalStateException.class, () -> newContextOf(WithoutProfile.class));
        Throwable reason = NestedExceptionUtils.getMostSpecificCause(problem);

        System.out.println(problem.getMessage());
        System.out.println(reason.getClass().getSimpleName());

        assertEquals("Failed to load ApplicationContext", problem.getMessage());
        assertEquals("NoSuchBeanDefinitionException", reason.getClass().getSimpleName());
    }

    /** Without the slash, the file is looked for in the package of the test class. */
    @Test
    void withoutSlash() {
        var problem = assertThrows(IllegalStateException.class, () -> newContextOf(WithoutSlash.class));
        Throwable reason = NestedExceptionUtils.getMostSpecificCause(problem);

        System.out.println(problem.getMessage());
        System.out.println(reason.getMessage());

        assertEquals("Failed to load ApplicationContext", problem.getMessage());
        assertTrue(reason.getMessage().contains("[club/lab23/test.properties]"));
    }

    /** The context that Spring would give to that test class. */
    private static ApplicationContext contextOf(Class<?> testClass) {
        return new TestContextManager(testClass).getTestContext().getApplicationContext();
    }

    /** The same, discarding first the one that another experiment may have left. */
    private static ApplicationContext newContextOf(Class<?> testClass) {
        var test = new TestContextManager(testClass).getTestContext();
        test.markApplicationContextDirty(HierarchyMode.EXHAUSTIVE);
        return test.getApplicationContext();
    }

    @SpringJUnitConfig(ClubConfig.class)
    @ActiveProfiles("dev")
    static class WithDev {
    }

    @SpringJUnitConfig(ClubConfig.class)
    @ActiveProfiles("dev")
    static class AlsoWithDev {
    }

    @SpringJUnitConfig(ClubConfig.class)
    @ActiveProfiles("prod")
    static class WithProd {
    }

    @SpringJUnitConfig(ClubConfig.class)
    @ActiveProfiles("dev")
    @TestPropertySource(properties = "fee.amount=1")
    static class WithDevAndAnotherFee {
    }

    @SpringJUnitConfig(ClubConfig.class)
    static class WithoutProfile {
    }

    @SpringJUnitConfig(ClubConfig.class)
    @ActiveProfiles("dev")
    @TestPropertySource(locations = "test.properties")
    static class WithoutSlash {
    }
}

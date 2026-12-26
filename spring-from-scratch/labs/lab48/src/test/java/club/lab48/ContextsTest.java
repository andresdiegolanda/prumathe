package club.lab48;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mockingDetails;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.ApplicationContext;
import org.springframework.test.context.TestContextManager;

/** Looks from outside at the contexts of three test classes. */
class ContextsTest {

    /** Which of the three layers each context has, and how many beans in total. */
    @Test
    @Order(1)
    void threeContexts() {
        ApplicationContext whole = contextOf(WholeApplication.class);
        ApplicationContext web = contextOf(WebSliceTest.class);
        ApplicationContext data = contextOf(DataSliceTest.class);

        System.out.println("@SpringBootTest: " + layers(whole));
        System.out.println("@WebMvcTest: " + layers(web));
        System.out.println("@DataJpaTest: " + layers(data));
        System.out.println("Beans: " + whole.getBeanDefinitionCount() + ", "
                + web.getBeanDefinitionCount() + " and " + data.getBeanDefinitionCount());

        assertEquals("[controller, service, repository]", layers(whole));
        assertEquals("[controller, a mock of the service]", layers(web));
        assertEquals("[repository]", layers(data));
        assertTrue(web.getBeanDefinitionCount() < whole.getBeanDefinitionCount());
        assertTrue(data.getBeanDefinitionCount() < whole.getBeanDefinitionCount());
    }

    /** A test class with no slice: the whole application. */
    @SpringBootTest
    static class WholeApplication {
    }

    /** The context that Spring gives to the tests of that class. */
    static ApplicationContext contextOf(Class<?> testClass) {
        return new TestContextManager(testClass).getTestContext().getApplicationContext();
    }

    private static String layers(ApplicationContext context) {
        List<String> found = new ArrayList<>();
        context.getBeansOfType(BookingController.class).values().forEach(bean -> found.add("controller"));
        context.getBeansOfType(BookingService.class).values()
                .forEach(bean -> found.add(mockingDetails(bean).isMock() ? "a mock of the service" : "service"));
        context.getBeansOfType(BookingRepository.class).values().forEach(bean -> found.add("repository"));
        return found.toString();
    }
}

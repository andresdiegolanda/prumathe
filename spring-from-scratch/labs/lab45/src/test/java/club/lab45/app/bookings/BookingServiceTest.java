package club.lab45.app.bookings;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import club.lab45.app.ClubApplication;
import java.util.Set;
import java.util.TreeSet;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.SpringBootConfiguration;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.ConfigurableApplicationContext;

/** It names no configuration: only the annotation of Boot. */
@SpringBootTest
class BookingServiceTest {

    @Autowired
    private BookingService service;

    @Autowired
    private ConfigurableApplicationContext context;

    /** The bean of the club, the bean of Boot and the property in the file: the application is here. */
    @Test
    @Order(1)
    void onlyTheAnnotation() {
        String main = context.getBeanNamesForAnnotation(SpringBootConfiguration.class)[0];

        System.out.println(service.report());
        System.out.println(service.json(1));
        System.out.println("Main class: " + main);
        System.out.println("jacksonObjectMapper, declared by: " + whoDeclared("jacksonObjectMapper"));

        assertEquals("Club Norte, bookings: 2", service.report());
        assertEquals("{\"id\":1,\"memberId\":1,\"court\":2}", service.json(1));
        assertEquals("clubApplication", main);
        assertEquals("Spring Boot", whoDeclared("jacksonObjectMapper"));
    }

    /** The application, started beside the test: are the beans the same? */
    @Test
    @Order(2)
    void sameBeans() {
        try (var application = SpringApplication.run(ClubApplication.class)) {
            Set<String> missing = names(application);
            missing.removeAll(names(context));
            Set<String> extra = names(context);
            extra.removeAll(names(application));

            System.out.println("Beans of the application that the test does not have: " + missing.size());
            System.out.println("Beans that only the test has: " + extra.size());
            extra.forEach(bean -> System.out.println("  " + bean.substring(bean.lastIndexOf('.') + 1)));
            System.out.println("Active profiles in the test: " + context.getEnvironment().getActiveProfiles().length);

            assertEquals(0, missing.size());
            assertEquals(2, extra.size());
            assertTrue(extra.stream().allMatch(bean -> bean.startsWith("org.springframework.boot.test.")));
            assertEquals(0, context.getEnvironment().getActiveProfiles().length);
        }
    }

    private static Set<String> names(ConfigurableApplicationContext context) {
        return new TreeSet<>(Set.of(context.getBeanDefinitionNames()));
    }

    /** The configuration class of a @Bean method: if it is from a package of Boot, nobody in the club wrote it. */
    private String whoDeclared(String bean) {
        String configuration = context.getBeanFactory().getBeanDefinition(bean).getFactoryBeanName();
        return configuration.startsWith("org.springframework.boot.") ? "Spring Boot" : "the club";
    }
}

package club.lab45.elsewhere;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import club.lab45.app.bookings.Booking;
import club.lab45.app.bookings.BookingService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** This test has a configuration of its own, nested inside it. */
@SpringBootTest
class OwnRecipeTest {

    @Autowired
    private ApplicationContext context;

    /** The nested configuration takes the place of the application. */
    @Test
    @Order(5)
    void ownRecipe() {
        boolean service = context.getBeanNamesForType(BookingService.class).length > 0;
        boolean mapper = context.getBeanNamesForType(ObjectMapper.class).length > 0;

        System.out.println("The booking of the recipe, court: " + context.getBean(Booking.class).court());
        System.out.println("Is there a BookingService? " + service);
        System.out.println("Is there an ObjectMapper? " + mapper);
        System.out.println("club.name: " + context.getEnvironment().getProperty("club.name"));

        assertEquals(9, context.getBean(Booking.class).court());
        assertFalse(service);
        assertFalse(mapper);
        assertEquals("Club Norte", context.getEnvironment().getProperty("club.name"));
    }

    @Configuration
    static class OwnRecipe {

        @Bean
        Booking booking() {
            return new Booking(1, 1, 9);
        }
    }
}

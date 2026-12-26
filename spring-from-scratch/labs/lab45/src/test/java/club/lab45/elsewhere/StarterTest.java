package club.lab45.elsewhere;

import static org.hamcrest.MatcherAssert.assertThat;
import static org.hamcrest.Matchers.is;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import club.lab45.app.bookings.Booking;
import club.lab45.app.bookings.BookingService;
import com.jayway.jsonpath.JsonPath;
import java.nio.file.Path;
import java.util.LinkedHashMap;
import java.util.Map;
import org.assertj.core.api.Assertions;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.skyscreamer.jsonassert.JSONAssert;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.junit.jupiter.SpringExtension;

/** What spring-boot-starter-test brings. This class has no annotation of Spring: no context starts. */
class StarterTest {

    /** One class of each library, and the file that it was loaded from. */
    @Test
    @Order(6)
    void whatItBrings() throws Exception {
        Map<String, Class<?>> libraries = new LinkedHashMap<>();
        libraries.put("junit-jupiter-api", Test.class);
        libraries.put("spring-test", SpringExtension.class);
        libraries.put("spring-boot-test", SpringBootTest.class);
        libraries.put("assertj-core", Assertions.class);
        libraries.put("hamcrest", org.hamcrest.Matchers.class);
        libraries.put("mockito-core", Mockito.class);
        libraries.put("json-path", JsonPath.class);
        libraries.put("jsonassert", JSONAssert.class);

        for (var library : libraries.entrySet()) {
            String file = fileOf(library.getValue());
            System.out.println(library.getValue().getSimpleName() + ": " + file);
            assertTrue(file.startsWith(library.getKey() + "-"));
        }
    }

    /** The same court, checked with five of them. */
    @Test
    @Order(7)
    void fiveChecks() {
        Booking booking = new Booking(1, 1, 2);

        assertEquals(2, booking.court());
        System.out.println("JUnit: passed");

        Assertions.assertThat(booking.court()).isEqualTo(2).isLessThan(5);
        System.out.println("AssertJ: passed");

        assertThat(booking.court(), is(2));
        System.out.println("Hamcrest: passed");

        int court = JsonPath.read("{\"id\":1,\"memberId\":1,\"court\":2}", "$.court");
        assertEquals(2, court);
        System.out.println("JsonPath found the court: " + court);

        BookingService service = mock(BookingService.class); // answers what the test tells it to
        when(service.find(1)).thenReturn(booking);
        assertEquals(2, service.find(1).court());
        System.out.println("Mockito answered the court: " + service.find(1).court());
    }

    private static String fileOf(Class<?> type) throws Exception {
        return Path.of(type.getProtectionDomain().getCodeSource().getLocation().toURI()).getFileName().toString();
    }
}

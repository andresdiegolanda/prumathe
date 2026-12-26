package club.lab22;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import org.junit.jupiter.api.RepeatedTest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.junit.jupiter.SpringJUnitConfig;

@SpringJUnitConfig(ClubConfig.class)
class RebuiltTest {

    /** Static, because JUnit creates another RebuiltTest for the second time. */
    static ConfigurableApplicationContext previous;

    @Autowired
    FeeBook book;

    @Autowired
    ConfigurableApplicationContext context;

    /** It leaves the book changed and says so: the second time there is another context. */
    @RepeatedTest(2)
    @DirtiesContext
    void rebuilt() {
        System.out.println("Fees at the start: " + book.size());
        assertEquals(2, book.size());

        if (previous != null) {
            System.out.println("Is the previous context open? " + previous.isActive());
            assertFalse(previous.isActive());
        }
        previous = context;
        book.add(new Fee("Zoe", 10));
    }
}

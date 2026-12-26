package club.lab11;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.NoSuchBeanDefinitionException;
import org.springframework.beans.factory.NoUniqueBeanDefinitionException;
import org.springframework.beans.factory.UnsatisfiedDependencyException;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Service;

class TwoCandidatesTest {

    private static final Fee FEE = new Fee("Ana", 30);

    /** Two beans of the type, and nothing to choose with: the context does not start. */
    @Test
    @Order(1)
    void twoCandidates() {
        Throwable reason = whyItDoesNotStart(ClubConfig.class, FeeService.class);

        System.out.println(reason.getClass().getSimpleName());
        System.out.println(reason.getMessage());

        assertEquals(NoUniqueBeanDefinitionException.class, reason.getClass());
        assertTrue(reason.getMessage().endsWith("found 2: cardChannel,cashChannel"));
    }

    /** The parameter is called cashChannel, like one of the two beans. */
    @Test
    @Order(2)
    void byName() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class, FeeServiceByName.class)) {
            String line = context.getBean(FeeServiceByName.class).charge(FEE);

            System.out.println(line);

            assertEquals("Ana pays 30 in cash", line);
        }
    }

    /** The configuration marks one of the two. FeeService stays as it was, and getBean follows the mark too. */
    @Test
    @Order(3)
    void withPrimary() {
        try (var context = new AnnotationConfigApplicationContext(PrimaryConfig.class, FeeService.class)) {
            String line = context.getBean(FeeService.class).charge(FEE);
            PaymentChannel channel = context.getBean(PaymentChannel.class);

            System.out.println(line);
            System.out.println("getBean gives: " + channel.getClass().getSimpleName());

            assertEquals("Ana pays 30 by card", line);
            assertEquals(CardChannel.class, channel.getClass());
        }
    }

    /** Two preferred beans are again two candidates. */
    @Test
    @Order(4)
    void twoPrimaries() {
        Throwable reason = whyItDoesNotStart(TwoPrimariesConfig.class, FeeService.class);

        System.out.println(reason.getClass().getSimpleName());
        System.out.println(reason.getMessage());

        assertEquals(NoUniqueBeanDefinitionException.class, reason.getClass());
        assertTrue(reason.getMessage().contains("more than one 'primary' bean found"));
    }

    /** The parameter names the cash, and the configuration prefers the card. */
    @Test
    @Order(5)
    void primaryAndName() {
        try (var context = new AnnotationConfigApplicationContext(PrimaryConfig.class, FeeServiceByName.class)) {
            String line = context.getBean(FeeServiceByName.class).charge(FEE);

            System.out.println(line);

            assertEquals("Ana pays 30 by card", line);
        }
    }

    /** The service asks for the cash with a qualifier. */
    @Test
    @Order(6)
    void withQualifier() {
        try (var context = new AnnotationConfigApplicationContext(ClubConfig.class, FeeServiceByQualifier.class)) {
            String line = context.getBean(FeeServiceByQualifier.class).charge(FEE);

            System.out.println(line);

            assertEquals("Ana pays 30 in cash", line);
        }
    }

    /** A qualifier that no bean has: there is a preferred bean, and it is not used. */
    @Test
    @Order(7)
    void unknownQualifier() {
        Throwable reason = whyItDoesNotStart(PrimaryConfig.class, FeeServiceByTransfer.class);

        System.out.println(reason.getClass().getSimpleName());

        assertEquals(NoSuchBeanDefinitionException.class, reason.getClass());
    }

    /** The service asks for the cash with a qualifier, and the configuration prefers the card. */
    @Test
    @Order(8)
    void primaryAndQualifier() {
        try (var context = new AnnotationConfigApplicationContext(PrimaryConfig.class, FeeServiceByQualifier.class)) {
            FeeServiceByQualifier service = context.getBean(FeeServiceByQualifier.class);
            String line = service.charge(FEE);

            System.out.println(line);

            assertEquals("Ana pays 30 in cash", line);
            assertEquals(CashChannel.class, service.channel().getClass());
        }
    }

    /** Starts a context that has to fail, and returns the cause: what happened at the injection. */
    private static Throwable whyItDoesNotStart(Class<?>... classes) {
        return assertThrows(UnsatisfiedDependencyException.class,
                () -> new AnnotationConfigApplicationContext(classes)).getCause();
    }

    /** PrimaryConfig with a second @Primary. */
    @Configuration
    static class TwoPrimariesConfig {

        @Bean
        @Primary
        PaymentChannel cardChannel() {
            return new CardChannel();
        }

        @Bean
        @Primary
        PaymentChannel cashChannel() {
            return new CashChannel();
        }
    }

    /** FeeServiceByQualifier with a value that no bean has. */
    @Service
    static class FeeServiceByTransfer {

        FeeServiceByTransfer(@Qualifier("transferChannel") PaymentChannel channel) {
        }
    }
}

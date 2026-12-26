package club.lab52;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.springframework.aop.framework.Advised;
import org.springframework.aop.support.AopUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AuthenticationCredentialsNotFoundException;
import org.springframework.security.config.annotation.method.configuration.EnableGlobalMethodSecurity;
import org.springframework.security.test.context.support.WithMockUser;

/** Who calls is written above each experiment: @WithMockUser puts that user in the SecurityContext. */
@SpringBootTest(classes = ClubApplication.class)
class MethodSecurityTest {

    @Autowired
    FeeService fees;

    @Autowired
    OfficeService office;

    /** Ana is a member, and the rule asks for the treasurer: the method does not start. */
    @Test
    @Order(1)
    @WithMockUser(username = "ana", roles = "MEMBER")
    void memberCollects() {
        Exception rejection = assertThrows(AccessDeniedException.class, () -> fees.collect("Carla"));

        System.out.println("AccessDeniedException: " + rejection.getMessage());

        assertEquals("Access is denied", rejection.getMessage());
    }

    /** Bruno is the treasurer. Who let him in is a proxy, with the interceptor of the security. */
    @Test
    @Order(2)
    @WithMockUser(username = "bruno", roles = "TREASURER")
    void whoChecks() {
        String interceptor = ((Advised) fees).getAdvisors()[0].getAdvice().getClass().getSimpleName();

        System.out.println("Is feeService a proxy? " + AopUtils.isCglibProxy(fees));
        System.out.println("It runs: " + interceptor);
        fees.collect("Carla");

        assertTrue(AopUtils.isCglibProxy(fees));
        assertEquals("MethodSecurityInterceptor", interceptor);
    }

    /** Nobody said who calls, so there is no user to compare with the rule. */
    @Test
    @Order(3)
    void nobodyCollects() {
        assertThrows(AuthenticationCredentialsNotFoundException.class, () -> fees.collect("Carla"));

        System.out.println("AuthenticationCredentialsNotFoundException");
    }

    /** The rule looks at what the method returned, so the method has already run. */
    @Test
    @Order(4)
    @WithMockUser(username = "ana", roles = "MEMBER")
    void afterTheMethod() {
        Receipt own = fees.issueReceipt("ana");
        System.out.println("Ana receives: receipt " + own.number());

        assertThrows(AccessDeniedException.class, () -> fees.issueReceipt("carla"));
        System.out.println("AccessDeniedException");
        System.out.println("receipts issued: " + fees.issuedReceipts());

        assertEquals(2, fees.issuedReceipts());
    }

    /** The three families enabled: the three rules reject Ana. */
    @Test
    @Order(5)
    @WithMockUser(username = "ana", roles = "MEMBER")
    void threeFamilies() {
        assertTrue(isRejected("@PreAuthorize", office::closeMonth));
        assertTrue(isRejected("@Secured", office::changeFee));
        assertTrue(isRejected("@RolesAllowed", office::removeMember));
    }

    /** Only one family enabled: nobody reads the other two annotations. */
    @Test
    @Order(6)
    @WithMockUser(username = "ana", roles = "MEMBER")
    void onlyPrePost() {
        try (var context = new AnnotationConfigApplicationContext(OnlyPrePostConfig.class)) {
            OfficeService office = context.getBean(OfficeService.class);

            assertTrue(isRejected("@PreAuthorize", office::closeMonth));
            assertFalse(isRejected("@Secured", office::changeFee));
            assertFalse(isRejected("@RolesAllowed", office::removeMember));
        }
    }

    /** Ana calls a method without a rule, which calls collect with this: the proxy does not see it. */
    @Test
    @Order(7)
    @WithMockUser(username = "ana", roles = "MEMBER")
    void internalCall() {
        assertDoesNotThrow(() -> fees.collectBoth("Bruno", "Carla"));
        assertThrows(AccessDeniedException.class, () -> fees.collect("Carla"));

        System.out.println("AccessDeniedException");
    }

    /** The administrator passes the three rules. */
    @Test
    @WithMockUser(username = "carla", roles = "ADMIN")
    void administrator() {
        assertFalse(isRejected("@PreAuthorize", office::closeMonth));
        assertFalse(isRejected("@Secured", office::changeFee));
        assertFalse(isRejected("@RolesAllowed", office::removeMember));
    }

    @Configuration
    @EnableGlobalMethodSecurity(prePostEnabled = true)
    static class OnlyPrePostConfig {

        @Bean
        OfficeService officeService() {
            return new OfficeService();
        }
    }

    /** Makes the call. If the rule rejects it, says so; if it does not, the method prints its line. */
    private static boolean isRejected(String annotation, Runnable call) {
        try {
            call.run();
            return false;
        } catch (AccessDeniedException rejection) {
            System.out.println(annotation + ": rejected");
            return true;
        }
    }
}

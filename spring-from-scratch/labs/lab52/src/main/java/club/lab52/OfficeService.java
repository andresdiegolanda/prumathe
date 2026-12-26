package club.lab52;

import javax.annotation.security.RolesAllowed;
import org.springframework.security.access.annotation.Secured;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

/** The same rule, only the administrator, written with each of the three families. */
@Service
public class OfficeService {

    /** From Spring Security: an expression in SpEL. */
    @PreAuthorize("hasRole('ADMIN')")
    public void closeMonth() {
        System.out.println("closeMonth ran");
    }

    /** From Spring Security, and older: a list of names, with their prefix. */
    @Secured("ROLE_ADMIN")
    public void changeFee() {
        System.out.println("changeFee ran");
    }

    /** From a standard of Java, JSR-250: a list of roles. */
    @RolesAllowed("ADMIN")
    public void removeMember() {
        System.out.println("removeMember ran");
    }
}

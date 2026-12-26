package club.lab19;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;

/** Two pointcuts with a name, and one advice that combines them. */
@Aspect
public class AuditAspect {

    private int notes;

    /** Every method of the classes in the package fees, and in the packages inside it. */
    @Pointcut("within(club.lab19.fees..*)")
    public void inFees() {
    }

    /** Every method that has @Audited, in any class. */
    @Pointcut("@annotation(club.lab19.Audited)")
    public void audited() {
    }

    @Before("inFees() && audited()")
    public void note() {
        notes++;
        System.out.println("  audit: on record");
    }

    /** How many times the advice ran. */
    public int notes() {
        return notes;
    }
}

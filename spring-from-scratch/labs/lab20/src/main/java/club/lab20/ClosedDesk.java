package club.lab20;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.After;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;

/** The desk is closed: this @Around answers by itself and never calls proceed(). */
@Aspect
public class ClosedDesk {

    private static final String PAY = "execution(* club.lab20.FeeService.pay(..))";

    @Around(PAY)
    public Object around(ProceedingJoinPoint call) throws Throwable {
        System.out.println("@Around: in");
        return "closed today";
    }

    @Before(PAY)
    public void before() {
        System.out.println("@Before");
    }

    @After(PAY)
    public void after() {
        System.out.println("@After");
    }
}

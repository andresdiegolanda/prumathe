package club.lab20;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;

/** Both advice methods see the exception. Only @Around can stop it. */
@Aspect
public class NotPaid {

    private static final String PAY = "execution(* club.lab20.FeeService.pay(..))";

    @Around(PAY)
    public Object around(ProceedingJoinPoint call) throws Throwable {
        try {
            return call.proceed();
        } catch (IllegalArgumentException failure) {
            return "not paid";
        }
    }

    @AfterThrowing(PAY)
    public void afterThrowing() {
        System.out.println("@AfterThrowing");
    }
}

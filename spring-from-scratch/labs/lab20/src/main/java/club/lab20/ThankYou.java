package club.lab20;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;

/** One advice reads the result; the other one hands over a different result. */
@Aspect
public class ThankYou {

    private static final String PAY = "execution(* club.lab20.FeeService.pay(..))";

    @AfterReturning(pointcut = PAY, returning = "receipt")
    public void afterReturning(String receipt) {
        System.out.println("@AfterReturning: " + receipt);
    }

    @Around(PAY)
    public Object around(ProceedingJoinPoint call) throws Throwable {
        Object receipt = call.proceed();
        return receipt + ", thanks";
    }
}

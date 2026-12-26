package club.lab20;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;

/** A mistake: it calls proceed(), but it is void, so nobody hands over what came back. */
@Aspect
public class LostReceipt {

    @Around("execution(* club.lab20.FeeService.pay(..))")
    public void around(ProceedingJoinPoint call) throws Throwable {
        Object receipt = call.proceed();
        System.out.println("@Around has: " + receipt);
    }
}

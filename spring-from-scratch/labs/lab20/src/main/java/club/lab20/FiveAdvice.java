package club.lab20;

import java.util.Arrays;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.After;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.aspectj.lang.annotation.Pointcut;

/** The five types of advice on the same method. The order in this file is not the order in which they run. */
@Aspect
public class FiveAdvice {

    @Pointcut("execution(* club.lab20.FeeService.pay(..))")
    void pay() {
    }

    @After("pay()") // whether it returned or threw
    public void after() {
        System.out.println("@After");
    }

    @AfterThrowing(pointcut = "pay()", throwing = "failure") // only if it threw
    public void afterThrowing(RuntimeException failure) {
        System.out.println("@AfterThrowing: " + failure.getClass().getSimpleName());
    }

    @AfterReturning(pointcut = "pay()", returning = "receipt") // only if it returned
    public void afterReturning(String receipt) {
        System.out.println("@AfterReturning: " + receipt);
    }

    @Before("pay()")
    public void before(JoinPoint call) {
        System.out.println("@Before: " + call.getSignature().getName() + " " + Arrays.toString(call.getArgs()));
    }

    @Around("pay()")
    public Object around(ProceedingJoinPoint call) throws Throwable {
        System.out.println("@Around: in");
        Object result = call.proceed(); // from here to the method, and back
        System.out.println("@Around: out");
        return result;
    }
}

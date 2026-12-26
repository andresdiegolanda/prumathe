package club.lab20;

import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Aspect;

/** Two advice methods for a failure. The type of the parameter says which exceptions each one wants. */
@Aspect
public class FailureLog {

    private static final String PAY = "execution(* club.lab20.FeeService.pay(..))";

    @AfterThrowing(pointcut = PAY, throwing = "failure")
    public void wrongAmount(IllegalArgumentException failure) {
        System.out.println("wrongAmount saw it: " + failure.getMessage());
    }

    @AfterThrowing(pointcut = PAY, throwing = "failure")
    public void wrongMoment(IllegalStateException failure) {
        System.out.println("wrongMoment saw it: " + failure.getMessage());
    }
}

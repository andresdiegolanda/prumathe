package club.lab18;

import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.stereotype.Component;

/** An aspect. It is also a bean: @Aspect says what it is, @Component makes the scan find it. */
@Aspect
@Component
public class CallLog {

    @Before("execution(* pay(..))") // before each execution of a method named pay
    public void write() {
        System.out.println("aspect: before pay");
    }
}

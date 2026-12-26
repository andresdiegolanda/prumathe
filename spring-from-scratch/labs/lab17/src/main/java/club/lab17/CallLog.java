package club.lab17;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;

/** The aspect: the line of the log, written once, and the rule that says where it goes. */
@Aspect
public class CallLog {

    @Before("bean(*Service)") // where: in the beans whose name ends in Service
    public void write(JoinPoint call) { // what: one line, with the name of the method
        System.out.println("log: " + call.getSignature().getName());
    }
}

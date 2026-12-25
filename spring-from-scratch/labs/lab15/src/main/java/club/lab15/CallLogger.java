package club.lab15;

import org.aopalliance.intercept.MethodInterceptor;
import org.aopalliance.intercept.MethodInvocation;

/** What the proxy does with each call: it writes the name of the method and lets the call go on. */
public class CallLogger implements MethodInterceptor {

    @Override
    public Object invoke(MethodInvocation call) throws Throwable {
        System.out.println("proxy: " + call.getMethod().getName());
        return call.proceed(); // now the method of the real object runs
    }
}

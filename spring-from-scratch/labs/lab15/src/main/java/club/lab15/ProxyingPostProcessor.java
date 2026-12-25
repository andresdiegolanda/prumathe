package club.lab15;

import java.util.Set;
import org.springframework.aop.framework.ProxyFactory;
import org.springframework.beans.factory.config.BeanPostProcessor;

/** Receives each bean when it is ready and, for the chosen ones, returns a proxy in its place. */
public class ProxyingPostProcessor implements BeanPostProcessor {

    private final boolean proxyTargetClass;
    private final Set<String> beanNames;

    public ProxyingPostProcessor(boolean proxyTargetClass, String... beanNames) {
        this.proxyTargetClass = proxyTargetClass;
        this.beanNames = Set.of(beanNames);
    }

    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) {
        if (!beanNames.contains(beanName)) {
            return bean;
        }
        ProxyFactory factory = new ProxyFactory(bean);
        factory.setProxyTargetClass(proxyTargetClass); // true: a subclass, even with an interface
        factory.addAdvice(new CallLogger());
        return factory.getProxy();
    }
}

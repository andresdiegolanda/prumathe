package club.lab13;

import org.springframework.beans.factory.config.BeanPostProcessor;

/** Spring passes every bean through it, before and after its init. It only speaks of FeeService. */
public class InitWatcher implements BeanPostProcessor {

    @Override
    public Object postProcessBeforeInitialization(Object bean, String beanName) {
        if (bean instanceof FeeService) {
            System.out.println("post processor: before init");
        }
        return bean;
    }

    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) {
        if (bean instanceof FeeService) {
            System.out.println("post processor: after init");
        }
        return bean;
    }
}

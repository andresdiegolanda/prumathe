package club.lab14;

import org.springframework.beans.factory.config.BeanPostProcessor;

/** Writes a line for each bean, before and after its initialization, and returns the same bean. */
public class BeanLogger implements BeanPostProcessor {

    @Override
    public Object postProcessBeforeInitialization(Object bean, String beanName) {
        System.out.println("before: " + beanName);
        return bean;
    }

    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) {
        System.out.println("after: " + beanName);
        return bean;
    }
}

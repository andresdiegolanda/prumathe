package club.lab14;

import org.springframework.beans.factory.config.BeanFactoryPostProcessor;
import org.springframework.beans.factory.config.ConfigurableListableBeanFactory;

/** What a BeanFactoryPostProcessor must not do: ask for a bean. */
public class EarlyAsker implements BeanFactoryPostProcessor {

    @Override
    public void postProcessBeanFactory(ConfigurableListableBeanFactory factory) {
        factory.getBean("feeService"); // the container has to create it now
    }
}

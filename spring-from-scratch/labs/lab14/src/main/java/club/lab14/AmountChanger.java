package club.lab14;

import org.springframework.beans.factory.config.BeanDefinition;
import org.springframework.beans.factory.config.BeanFactoryPostProcessor;
import org.springframework.beans.factory.config.ConfigurableListableBeanFactory;

/** Writes a value in the definition of feeService. The bean does not exist yet. */
public class AmountChanger implements BeanFactoryPostProcessor {

    @Override
    public void postProcessBeanFactory(ConfigurableListableBeanFactory factory) {
        BeanDefinition definition = factory.getBeanDefinition("feeService");
        definition.getPropertyValues().add("amount", 15); // later, the container calls setAmount(15)
        System.out.println("definition of feeService: amount = 15");
    }
}

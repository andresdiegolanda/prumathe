package club.lab13;

import org.springframework.beans.factory.config.BeanFactoryPostProcessor;
import org.springframework.beans.factory.config.ConfigurableListableBeanFactory;

/** Spring calls it once, when all the definitions are loaded. It only looks at the ones it was told. */
public class DefinitionReader implements BeanFactoryPostProcessor {

    private final String[] beanNames;

    public DefinitionReader(String... beanNames) {
        this.beanNames = beanNames;
    }

    @Override
    public void postProcessBeanFactory(ConfigurableListableBeanFactory factory) {
        for (String name : beanNames) {
            System.out.println("definition of " + name + "? " + factory.containsBeanDefinition(name)
                    + ", object? " + factory.containsSingleton(name));
        }
    }
}

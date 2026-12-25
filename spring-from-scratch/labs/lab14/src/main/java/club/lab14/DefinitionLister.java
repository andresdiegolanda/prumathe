package club.lab14;

import org.springframework.beans.factory.config.BeanFactoryPostProcessor;
import org.springframework.beans.factory.config.ConfigurableListableBeanFactory;

/** Lists the definitions, and says which ones already have their bean. It changes nothing. */
public class DefinitionLister implements BeanFactoryPostProcessor {

    @Override
    public void postProcessBeanFactory(ConfigurableListableBeanFactory factory) {
        for (String name : factory.getBeanDefinitionNames()) {
            if (!name.startsWith("org.springframework")) { // the ones that Spring adds for itself
                boolean created = factory.containsSingleton(name);
                System.out.println(name + ": " + (created ? "already created" : "only a definition"));
            }
        }
    }
}

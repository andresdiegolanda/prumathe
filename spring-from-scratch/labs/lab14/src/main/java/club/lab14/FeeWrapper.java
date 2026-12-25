package club.lab14;

import org.springframework.beans.factory.config.BeanPostProcessor;

/** Returns another object in the place of each FeeService. The other beans stay as they are. */
public class FeeWrapper implements BeanPostProcessor {

    @Override
    public Object postProcessAfterInitialization(Object bean, String beanName) {
        if (bean instanceof FeeService) {
            return new RecordingFeeService((FeeService) bean);
        }
        return bean;
    }
}

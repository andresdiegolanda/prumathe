package club.lab13;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import org.springframework.beans.factory.DisposableBean;
import org.springframework.beans.factory.InitializingBean;

/** It asks to be told in the three ways that there are. In your classes, one is enough. */
public class CourtLights implements InitializingBean, DisposableBean {

    @PostConstruct
    public void annotatedInit() {
        System.out.println("init 1: @PostConstruct");
    }

    @Override
    public void afterPropertiesSet() {
        System.out.println("init 2: afterPropertiesSet");
    }

    public void configuredInit() {
        System.out.println("init 3: initMethod");
    }

    @PreDestroy
    public void annotatedDestroy() {
        System.out.println("destroy 1: @PreDestroy");
    }

    @Override
    public void destroy() {
        System.out.println("destroy 2: destroy");
    }

    public void configuredDestroy() {
        System.out.println("destroy 3: destroyMethod");
    }
}

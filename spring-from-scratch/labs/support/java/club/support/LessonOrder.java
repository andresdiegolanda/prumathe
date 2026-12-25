package club.support;

import java.util.Comparator;
import org.junit.jupiter.api.MethodDescriptor;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.MethodOrdererContext;
import org.junit.jupiter.api.Order;

/** When a whole lab runs, follows the @Order of each experiment. Those without it go last, by name. */
public class LessonOrder implements MethodOrderer {

    @Override
    public void orderMethods(MethodOrdererContext context) {
        context.getMethodDescriptors().sort(Comparator.comparingInt(LessonOrder::order)
                .thenComparing(experiment -> experiment.getMethod().getName()));
    }

    private static int order(MethodDescriptor experiment) {
        return experiment.findAnnotation(Order.class).map(Order::value).orElse(Integer.MAX_VALUE);
    }
}

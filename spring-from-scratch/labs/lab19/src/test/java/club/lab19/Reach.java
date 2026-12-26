package club.lab19;

import club.lab19.bookings.BookingService;
import club.lab19.fees.FeeService;
import club.lab19.fees.report.FeeReport;
import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.aop.MethodBeforeAdvice;
import org.springframework.aop.aspectj.AspectJExpressionPointcutAdvisor;
import org.springframework.aop.support.AopUtils;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

/** Tries an expression: says which of the eight methods of the club it reaches. */
final class Reach {

    /** The methods that the advice saw, and the beans that have a proxy. */
    record Result(List<String> methods, List<String> proxies) {
    }

    /** Starts the club with an advice on that expression, calls the eight methods and prints the ones that the advice saw. */
    static Result of(String expression) {
        List<String> seen = new ArrayList<>();
        try (var context = start(expression, seen)) {
            seen.clear(); // only the calls below count, not the ones of the startup
            callAll(context);
            System.out.println(expression);
            seen.forEach(method -> System.out.println("  " + method));
            if (seen.isEmpty()) {
                System.out.println("  (none)");
            }
            return new Result(seen, Arrays.stream(context.getBeanDefinitionNames())
                    .filter(name -> AopUtils.isAopProxy(context.getBean(name)))
                    .collect(Collectors.toList()));
        }
    }

    /** An advisor is an advice together with its pointcut. It does the job of an aspect, and its expression can be a parameter. */
    private static AnnotationConfigApplicationContext start(String expression, List<String> seen) {
        MethodBeforeAdvice advice = (method, args, target) -> seen.add(describe(method));
        var context = new AnnotationConfigApplicationContext();
        context.register(ClubConfig.class);
        context.registerBean(AspectJExpressionPointcutAdvisor.class, () -> {
            var advisor = new AspectJExpressionPointcutAdvisor();
            advisor.setExpression(expression);
            advisor.setAdvice(advice);
            return advisor;
        });
        context.refresh();
        return context;
    }

    /** The eight methods, always in the same order. */
    private static void callAll(AnnotationConfigApplicationContext context) {
        FeeService fees = context.getBean(FeeService.class);
        fees.pay("Ana");
        fees.pay("Ana", 50);
        fees.debtOf("Ana");
        fees.closeYear();

        FeeReport report = context.getBean(FeeReport.class);
        report.print();
        report.total();

        BookingService bookings = context.getBean(BookingService.class);
        bookings.book("Ana");
        bookings.cancel(7);
    }

    private static String describe(Method method) {
        String types = Arrays.stream(method.getParameterTypes()).map(Class::getSimpleName).collect(Collectors.joining(", "));
        return method.getDeclaringClass().getSimpleName() + "." + method.getName() + "(" + types + ")";
    }
}

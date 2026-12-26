package club.lab40;

import java.util.List;
import org.springframework.stereotype.Component;

/** Remembers whether a method of the controller ran, and who was waiting for it: the call stack. */
@Component
public class CallLog {

    private List<String> stack = List.of();

    /** Keeps the names of the classes on the stack, the last one called first. */
    public synchronized void record() {
        stack = StackWalker.getInstance()
                .walk(frames -> frames.skip(1).map(frame -> simpleName(frame.getClassName())).toList());
    }

    public synchronized boolean controllerRan() {
        return !stack.isEmpty();
    }

    public synchronized List<String> stack() {
        return stack;
    }

    private static String simpleName(String className) {
        return className.substring(className.lastIndexOf('.') + 1);
    }
}

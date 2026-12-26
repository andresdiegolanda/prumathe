package club.lab47;

import java.util.List;
import org.springframework.stereotype.Component;

/** Remembers who was waiting for the controller the last time it ran: the call stack. */
@Component
public class CallLog {

    private List<String> stack = List.of();

    /** Keeps the names of the classes on the stack, the last one called first. */
    public synchronized void record() {
        stack = StackWalker.getInstance()
                .walk(frames -> frames.skip(1).map(frame -> frame.getClassName()).toList());
    }

    public synchronized List<String> stack() {
        return stack;
    }
}

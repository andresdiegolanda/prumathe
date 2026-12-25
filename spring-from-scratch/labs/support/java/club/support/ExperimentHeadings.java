package club.support;

import java.io.ByteArrayOutputStream;
import java.io.OutputStream;
import java.io.PrintStream;
import java.util.Optional;
import org.junit.platform.engine.TestExecutionResult;
import org.junit.platform.engine.support.descriptor.MethodSource;
import org.junit.platform.launcher.TestExecutionListener;
import org.junit.platform.launcher.TestIdentifier;
import org.junit.platform.launcher.TestPlan;

/**
 * When a whole lab runs, says which experiment prints what comes next.
 *
 * JUnit creates the test class, and Spring its context, before it announces the experiment. What
 * they print waits here until the heading is written, so that it appears under it.
 */
public class ExperimentHeadings implements TestExecutionListener {

    private final ByteArrayOutputStream waiting = new ByteArrayOutputStream();
    private PrintStream console;
    private boolean insideExperiment;

    @Override
    public void testPlanExecutionStarted(TestPlan plan) {
        console = System.out;
        System.setOut(new PrintStream(new OutputStream() {
            @Override
            public void write(int one) {
                write(new byte[] {(byte) one}, 0, 1);
            }

            @Override
            public void write(byte[] text, int from, int length) {
                if (insideExperiment) {
                    console.write(text, from, length);
                } else {
                    waiting.write(text, from, length);
                }
            }
        }, true));
    }

    @Override
    public void executionStarted(TestIdentifier test) {
        experiment(test).ifPresent(name -> {
            console.println("== " + name);
            release();
            insideExperiment = true;
        });
    }

    @Override
    public void executionSkipped(TestIdentifier test, String reason) {
        experiment(test).ifPresent(name -> {
            console.println("== " + name + " (skipped)");
            release();
        });
    }

    @Override
    public void executionFinished(TestIdentifier test, TestExecutionResult result) {
        if (experiment(test).isPresent()) {
            insideExperiment = false;
        } else if (!insideExperiment) {
            release();
        }
    }

    @Override
    public void testPlanExecutionFinished(TestPlan plan) {
        release();
        System.setOut(console);
    }

    private void release() {
        console.write(waiting.toByteArray(), 0, waiting.size());
        waiting.reset();
    }

    /** The method name. The invocations of a parameterized test have no heading of their own. */
    private static Optional<String> experiment(TestIdentifier test) {
        if (test.getUniqueId().contains("-invocation:")) {
            return Optional.empty();
        }
        return test.getSource()
                .filter(MethodSource.class::isInstance)
                .map(source -> ((MethodSource) source).getMethodName());
    }
}

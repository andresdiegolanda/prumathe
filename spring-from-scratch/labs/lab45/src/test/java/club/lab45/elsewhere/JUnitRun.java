package club.lab45.elsewhere;

import static org.junit.platform.engine.discovery.DiscoverySelectors.selectClass;

import org.junit.platform.launcher.core.LauncherConfig;
import org.junit.platform.launcher.core.LauncherDiscoveryRequestBuilder;
import org.junit.platform.launcher.core.LauncherFactory;
import org.junit.platform.launcher.listeners.SummaryGeneratingListener;
import org.junit.platform.launcher.listeners.TestExecutionSummary;

/** Runs a whole test class, as your IDE does when you run the class and not one of its methods. */
class JUnitRun {

    static TestExecutionSummary of(Class<?> testClass) {
        var request = LauncherDiscoveryRequestBuilder.request().selectors(selectClass(testClass)).build();
        // Only our listener: the ones of whoever is running this lab stay out.
        var config = LauncherConfig.builder().enableTestExecutionListenerAutoRegistration(false).build();
        var result = new SummaryGeneratingListener();
        LauncherFactory.create(config).execute(request, result);
        return result.getSummary();
    }
}

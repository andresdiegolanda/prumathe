package club.lab23;

import java.util.ArrayList;
import java.util.List;
import org.springframework.core.env.ConfigurableEnvironment;

/** The value of a key in each source, in the order in which the Environment looks at them. */
class Pile {

    static List<String> of(ConfigurableEnvironment environment, String key) {
        List<String> lines = new ArrayList<>();
        environment.getPropertySources().forEach(source ->
                lines.add(source.getName() + ": " + source.getProperty(key)));
        return lines;
    }
}

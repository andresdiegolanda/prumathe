package club.lab33;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.net.JarURLConnection;
import java.net.URI;
import java.net.URL;
import java.nio.file.Path;
import java.util.Collections;
import java.util.Map;
import java.util.TreeMap;
import java.util.jar.JarFile;

/** The jars on the classpath of this lab, by name. Maven keeps each one in name/version/name-version.jar. */
class Libraries {

    private final Map<String, Path> jars = new TreeMap<>();

    Libraries() {
        try {
            // Every jar has this file, even one without classes.
            for (URL url : Collections.list(getClass().getClassLoader().getResources("META-INF/MANIFEST.MF"))) {
                if (url.openConnection() instanceof JarURLConnection connection) {
                    Path jar = Path.of(URI.create(connection.getJarFileURL().toString()));
                    if (jar.getNameCount() > 3) {
                        jars.put(jar.getParent().getParent().getFileName().toString(), jar);
                    }
                }
            }
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    Path jar(String name) {
        return jars.get(name);
    }

    long classesIn(String name) {
        try (JarFile file = new JarFile(jar(name).toFile())) {
            return file.stream().filter(entry -> entry.getName().endsWith(".class")).count();
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }
}

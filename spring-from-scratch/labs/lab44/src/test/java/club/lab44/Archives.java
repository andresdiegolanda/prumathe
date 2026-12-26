package club.lab44;

import java.io.BufferedReader;
import java.io.File;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.jar.Attributes;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.jar.JarOutputStream;
import java.util.jar.Manifest;
import java.util.stream.Stream;
import org.springframework.boot.loader.tools.Layouts;
import org.springframework.boot.loader.tools.Library;
import org.springframework.boot.loader.tools.LibraryScope;
import org.springframework.boot.loader.tools.Repackager;

/** Packages the classes of this lab in a folder for the experiment, and runs what it packaged. */
class Archives {

    private final Path folder;

    Archives(Path folder) {
        this.folder = folder;
    }

    /** What Maven makes without the plugin of Boot: a jar with the classes of the project. */
    Path plainJar(String mainClass) throws IOException {
        return pack("club.jar", "", mainClass);
    }

    /** What the plugin of Boot makes in a project of type war, with the server as provided. */
    Path war() throws IOException {
        Path war = pack("club.war", "WEB-INF/classes/", null);
        Repackager plugin = new Repackager(war.toFile());
        plugin.setBackupSource(false);
        plugin.setLayout(new Layouts.War());
        plugin.setMainClass(ClubApplication.class.getName());
        plugin.repackage(add -> {
            // Every jar that the experiments see: a few more than the real war has.
            for (String jar : System.getProperty("java.class.path").split(File.pathSeparator)) {
                if (jar.endsWith(".jar")) {
                    boolean server = jar.contains("tomcat-embed");
                    add.library(new Library(new File(jar), server ? LibraryScope.PROVIDED : LibraryScope.COMPILE));
                }
            }
        });
        return war;
    }

    private Path pack(String name, String classesFolder, String mainClass) throws IOException {
        Manifest manifest = new Manifest();
        manifest.getMainAttributes().put(Attributes.Name.MANIFEST_VERSION, "1.0");
        if (mainClass != null) {
            manifest.getMainAttributes().put(Attributes.Name.MAIN_CLASS, mainClass);
        }
        Path classes = new File(ClubApplication.class.getProtectionDomain().getCodeSource().getLocation().getPath()).toPath();
        Path file = folder.resolve(name);
        try (var jar = new JarOutputStream(Files.newOutputStream(file), manifest); Stream<Path> all = Files.walk(classes)) {
            for (Path one : all.filter(Files::isRegularFile).sorted().toList()) {
                jar.putNextEntry(new JarEntry(classesFolder + classes.relativize(one).toString().replace('\\', '/')));
                Files.copy(one, jar);
            }
        }
        return file;
    }

    /** The folder, inside the file, where the library whose name starts like this one is. */
    static String folderOf(Path archive, String library) throws IOException {
        try (JarFile jar = new JarFile(archive.toFile())) {
            String entry = jar.stream().map(JarEntry::getName).filter(name -> name.contains("/" + library)).findFirst().orElse("nowhere/");
            return entry.substring(0, entry.lastIndexOf('/') + 1);
        }
    }

    static String inManifest(Path archive, String name) throws IOException {
        try (JarFile jar = new JarFile(archive.toFile())) {
            return jar.getManifest().getMainAttributes().getValue(name);
        }
    }

    /** java -jar with that file, in another process. */
    Process run(Path archive) throws IOException {
        List<String> line = new ArrayList<>(List.of(Path.of(System.getProperty("java.home"), "bin", "java").toString(),
                "-Duser.language=en", "-Dserver.port=0", "-jar", archive.getFileName().toString()));
        return new ProcessBuilder(line).directory(folder.toFile()).redirectErrorStream(true).start();
    }

    /** The first line of the process that has this text, or nothing if it ends without writing it. */
    static String lineWith(Process process, String text) throws IOException {
        var output = new BufferedReader(new InputStreamReader(process.getInputStream()));
        for (String line = output.readLine(); line != null; line = output.readLine()) {
            if (line.contains(text)) {
                return line;
            }
        }
        return "";
    }
}

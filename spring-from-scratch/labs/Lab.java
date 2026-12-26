import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.jar.Attributes;
import java.util.jar.JarFile;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;

/**
 * Runs the experiments of the course: java Lab.java 15 jdkProxy
 *
 * An experiment is a JUnit test method. This launcher finds its class, runs it with Maven and
 * shows only what the experiment prints, plus one line with the result.
 */
public class Lab {

    static final int LAST_LAB = 57;
    static final int JDK = 17;
    static final String PORT = "18100";

    /** A test annotation and, after any other annotation, the name of its method. */
    static final Pattern EXPERIMENT = Pattern.compile(
            "@(?:Test|ParameterizedTest|RepeatedTest)\\b[\\s\\S]*?\\bvoid\\s+(\\w+)\\s*\\(");

    /** Lines that Maven writes about itself. */
    static final Pattern MAVEN_LINE = Pattern.compile("^\\[(?:INFO|WARNING|ERROR)\\].*");

    public static void main(String[] args) throws Exception {
        if (args.length == 0 || args[0].matches("help|-h|--help")) {
            usage();
            return;
        }
        System.exit(launch(args));
    }

    static int launch(String[] args) throws Exception {
        if (args.length > 2 || !args[0].matches("\\d{1,2}") || Integer.parseInt(args[0]) > LAST_LAB) {
            System.out.println("Not a lab: " + String.join(" ", args));
            usage();
            return 2;
        }
        int number = Integer.parseInt(args[0]);
        Path module = Paths.get(String.format("lab%02d", number));
        if (!Files.exists(module.resolve("pom.xml"))) {
            System.out.println("There is no " + module + " here. Run this from the labs folder of the course.");
            return 2;
        }
        int jdk = Runtime.version().feature();
        if (jdk < JDK) {
            System.out.println("This is JDK " + jdk + " and the labs need JDK " + JDK
                    + ". Install it, or run them with Docker.");
            return 2;
        }
        if (jdk > JDK) {
            System.out.println("Note: this is JDK " + jdk + ". The course uses JDK " + JDK
                    + ", and some labs can fail with another one.");
        }
        String what = args.length == 2 ? args[1] : null;
        if ("run".equals(what)) {
            return application(number, module);
        }
        if ("deps".equals(what)) {
            return dependencies(number, module);
        }
        if ("package".equals(what) || "runjar".equals(what)) {
            return archive(number, module, what.equals("runjar"));
        }
        return experiments(number, module, what);
    }

    static int experiments(int number, Path module, String name) throws Exception {
        Map<String, String> found = findExperiments(module);
        if (found.isEmpty()) {
            System.out.println("Lab " + number + " has no experiments.");
            return 2;
        }
        if (name != null && !found.containsKey(name)) {
            System.out.println("Lab " + number + " has no experiment called " + name + ". It has: "
                    + String.join(", ", found.keySet()));
            return 2;
        }
        Path reports = target(module).resolve("surefire-reports");
        deleteReports(reports);

        List<String> goals = new ArrayList<>(List.of("test"));
        // The profile adds a heading for each experiment and the order of the lesson.
        goals.add(name == null ? "-Pwhole-lab" : "-Dtest=" + found.get(name) + "#" + name);
        List<String> mavenLines = new ArrayList<>();
        int exit = maven(module, goals, Map.of(), mavenLines);

        int passed = 0;
        int failed = 0;
        int skipped = 0;
        for (Element test : testCases(reports)) {
            Element problem = child(test, "failure") != null ? child(test, "failure") : child(test, "error");
            if (problem != null) {
                failed++;
                explain(test, problem);
            } else if (child(test, "skipped") != null) {
                skipped++;
            } else {
                passed++;
            }
        }
        String what = "lab " + number + (name == null ? "" : " " + name);
        if (failed == 0 && (exit != 0 || passed + skipped == 0)) {
            showMavenProblem(mavenLines);
            System.out.println("NOT RUN: " + what);
            return 1;
        }
        String counts = name != null && passed + failed + skipped == 1 ? (skipped == 1 ? " (skipped)" : "")
                : " (" + passed + " passed" + (failed > 0 ? ", " + failed + " failed" : "")
                        + (skipped > 0 ? ", " + skipped + " skipped" : "") + ")";
        System.out.println((failed == 0 ? "OK: " : "FAILED: ") + what + counts);
        return failed == 0 ? 0 : 1;
    }

    static int application(int number, Path module) throws Exception {
        if (!hasApplication(number, module)) {
            return 2;
        }
        System.out.println("Lab " + number + " on http://127.0.0.1:" + PORT + " (stop it with Ctrl+C)");
        List<String> mavenLines = new ArrayList<>();
        int exit = maven(module, List.of("spring-boot:run"), webAddress(), mavenLines);
        if (exit != 0) {
            showMavenProblem(mavenLines);
            System.out.println("STOPPED: lab " + number + " run");
        }
        return exit == 0 ? 0 : 1;
    }

    static boolean hasApplication(int number, Path module) throws IOException {
        for (Path file : javaFiles(module.resolve("src/main/java"))) {
            if (Files.readString(file).contains("static void main(")) {
                return true;
            }
        }
        System.out.println("Lab " + number + " has no application to run, only experiments.");
        return false;
    }

    /** Where a web application listens. Spring Boot reads these two environment variables. */
    static Map<String, String> webAddress() {
        return Map.of("SERVER_ADDRESS", System.getenv().getOrDefault("LAB_ADDRESS", "127.0.0.1"),
                "SERVER_PORT", PORT);
    }

    /** Shows the dependency tree of a lab. */
    static int dependencies(int number, Path module) throws Exception {
        Path tree = target(module).resolve("dependencies.txt").toAbsolutePath();
        Files.deleteIfExists(tree);
        List<String> mavenLines = new ArrayList<>();
        int exit = maven(module, List.of("dependency:tree", "-DoutputFile=" + tree), Map.of(), mavenLines);
        if (exit != 0) {
            showMavenProblem(mavenLines);
            System.out.println("NOT RUN: lab " + number + " deps");
            return 1;
        }
        List<String> lines = Files.readAllLines(tree);
        System.out.println(module); // Maven starts with the lab itself and the version of the kit
        lines.stream().skip(1).forEach(System.out::println);
        return 0;
    }

    /** Builds the jar or the war of a lab, and shows what is inside it or runs it. */
    static int archive(int number, Path module, boolean run) throws Exception {
        if (!hasApplication(number, module)) {
            return 2;
        }
        String what = "lab " + number + (run ? " runjar" : " package");
        for (Path old : archives(module)) {
            Files.delete(old);
        }
        List<String> mavenLines = new ArrayList<>();
        int exit = maven(module, List.of("package", "-Dmaven.test.skip=true"), Map.of(), mavenLines);
        List<Path> built = archives(module);
        if (exit != 0 || built.isEmpty()) {
            showMavenProblem(mavenLines);
            System.out.println("NOT RUN: " + what);
            return 1;
        }
        Path file = built.get(0);
        for (Path other : built) {
            file = manifest(other).getValue("Start-Class") != null ? other : file;
        }
        if (!run) {
            describe(file);
            return 0;
        }
        System.out.println("java -jar " + file.getFileName() + " on http://127.0.0.1:" + PORT + " (stop it with Ctrl+C)");
        ProcessBuilder builder = new ProcessBuilder(
                Paths.get(System.getProperty("java.home"), "bin", "java").toString(),
                "-jar", file.toAbsolutePath().toString());
        builder.environment().putAll(webAddress());
        exit = show(builder, null);
        if (exit != 0) {
            System.out.println("STOPPED: " + what);
        }
        return exit == 0 ? 0 : 1;
    }

    /** The jar and war files that a lab built. */
    static List<Path> archives(Path module) throws IOException {
        if (!Files.isDirectory(target(module))) {
            return List.of();
        }
        try (Stream<Path> files = Files.list(target(module))) {
            return files.filter(file -> file.toString().matches(".*\\.(jar|war)")).sorted()
                    .collect(Collectors.toList());
        }
    }

    static Attributes manifest(Path file) throws IOException {
        try (JarFile jar = new JarFile(file.toFile())) {
            return jar.getManifest().getMainAttributes();
        }
    }

    /** The name of the file, how many files each part has, and the two classes of its manifest. */
    static void describe(Path file) throws IOException {
        Map<String, Integer> parts = new TreeMap<>();
        try (JarFile jar = new JarFile(file.toFile())) {
            jar.stream().filter(entry -> !entry.isDirectory())
                    .forEach(entry -> parts.merge(part(entry.getName()), 1, Integer::sum));
        }
        System.out.println(file.getFileName());
        parts.forEach((part, files) -> System.out.println("  " + part + (!part.endsWith("/") ? ""
                : "  " + files + (part.contains("/lib") ? files == 1 ? " library" : " libraries"
                        : files == 1 ? " file" : " files"))));
        for (String name : List.of("Main-Class", "Start-Class")) {
            String value = manifest(file).getValue(name);
            System.out.println(name + ": " + (value == null ? "(none)" : value));
        }
    }

    /** The part of the file that an entry belongs to: one of the folders that matter, or its first folder. */
    static String part(String entry) {
        Matcher folder = Pattern.compile(
                "^(?:(?:BOOT|WEB)-INF/(?:classes|lib|lib-provided)/|(?:BOOT|WEB)-INF/[^/]+$"
                        + "|org/springframework/boot/loader/|[^/]+/|[^/]+$)").matcher(entry);
        return folder.find() ? folder.group() : entry;
    }

    /** The folder where a lab leaves what it builds: in the container, one outside your files. */
    static Path target(Path module) {
        String target = System.getenv("LAB_TARGET");
        return target == null ? module.resolve("target") : Paths.get(target);
    }

    /** Runs Maven on one module. Its own lines are kept aside; the others are shown as they come. */
    static int maven(Path module, List<String> goals, Map<String, String> environment, List<String> mavenLines)
            throws Exception {
        boolean windows = System.getProperty("os.name").startsWith("Windows");
        List<String> command = new ArrayList<>(windows
                ? List.of(Paths.get("mvnw.cmd").toAbsolutePath().toString())
                : List.of("sh", "mvnw"));
        command.addAll(List.of("-q", "-B", "-ntp", "-f", module + "/pom.xml"));
        if (System.getenv("LAB_TARGET") != null) {
            command.add("-Dlab.target=" + System.getenv("LAB_TARGET"));
        }
        command.addAll(goals);

        ProcessBuilder builder = new ProcessBuilder(command);
        builder.environment().put("JAVA_HOME", System.getProperty("java.home"));
        builder.environment().putAll(environment);
        return show(builder, mavenLines);
    }

    /** Runs a program and shows its lines as they come, except those of Maven, if a list for them is given. */
    static int show(ProcessBuilder builder, List<String> mavenLines) throws Exception {
        Process process = builder.redirectErrorStream(true).start();
        process.getOutputStream().close();
        Runtime.getRuntime().addShutdownHook(new Thread(() -> stop(process)));
        try (BufferedReader output = new BufferedReader(new InputStreamReader(process.getInputStream()))) {
            for (String line = output.readLine(); line != null; line = output.readLine()) {
                if (mavenLines != null && MAVEN_LINE.matcher(line).matches()) {
                    mavenLines.add(line);
                } else if (!line.equals(" @ ")) { // Maven leaves this one behind when it cannot read a pom.xml
                    System.out.println(line);
                }
            }
        }
        return process.waitFor();
    }

    /** Ctrl+C reaches here: Maven and the application it started stop with the launcher. */
    static void stop(Process process) {
        List<ProcessHandle> all = process.descendants().collect(Collectors.toList());
        all.add(process.toHandle());
        all.forEach(ProcessHandle::destroy);
        for (ProcessHandle one : all) {
            try {
                one.onExit().get(10, java.util.concurrent.TimeUnit.SECONDS);
            } catch (Exception late) {
                one.destroyForcibly();
            }
        }
    }

    /** The experiments of a lab, in the order they are written, each with its test class. */
    static Map<String, String> findExperiments(Path module) throws IOException {
        Map<String, String> found = new LinkedHashMap<>();
        for (Path file : javaFiles(module.resolve("src/test/java"))) {
            Matcher experiment = EXPERIMENT.matcher(Files.readString(file));
            while (experiment.find()) {
                found.put(experiment.group(1), file.getFileName().toString().replace(".java", ""));
            }
        }
        return found;
    }

    static List<Path> javaFiles(Path folder) throws IOException {
        if (!Files.isDirectory(folder)) {
            return List.of();
        }
        try (Stream<Path> files = Files.walk(folder)) {
            return files.filter(file -> file.toString().endsWith(".java")).sorted().collect(Collectors.toList());
        }
    }

    static List<Path> reportFiles(Path reports) throws IOException {
        if (!Files.isDirectory(reports)) {
            return List.of();
        }
        try (Stream<Path> files = Files.list(reports)) {
            return files.filter(file -> file.getFileName().toString().matches("TEST-.*\\.xml")).sorted()
                    .collect(Collectors.toList());
        }
    }

    static void deleteReports(Path reports) throws IOException {
        for (Path report : reportFiles(reports)) {
            Files.delete(report);
        }
    }

    static List<Element> testCases(Path reports) throws Exception {
        List<Element> tests = new ArrayList<>();
        for (Path report : reportFiles(reports)) {
            NodeList nodes = DocumentBuilderFactory.newInstance().newDocumentBuilder()
                    .parse(report.toFile()).getElementsByTagName("testcase");
            for (int i = 0; i < nodes.getLength(); i++) {
                tests.add((Element) nodes.item(i));
            }
        }
        return tests;
    }

    static Element child(Element parent, String name) {
        return (Element) parent.getElementsByTagName(name).item(0);
    }

    /** Says which experiment failed, on which line of its class, and why. */
    static void explain(Element test, Element problem) {
        String testClass = test.getAttribute("classname");
        String file = testClass.substring(testClass.lastIndexOf('.') + 1).replaceAll("\\$.*", "") + ".java";
        Matcher line = Pattern.compile("\\(" + Pattern.quote(file) + ":\\d+\\)").matcher(problem.getTextContent());
        String place = line.find() ? line.group() : "(" + file + ")";
        String message = problem.getAttribute("message").isBlank()
                ? problem.getAttribute("type") : problem.getAttribute("message").strip();
        System.out.println("FAILED " + test.getAttribute("name") + " " + place);
        message.lines().limit(12).forEach(text -> System.out.println("  " + text));
    }

    /** Maven could not get to the tests: a compile error, a download, a wrong pom.xml. */
    static void showMavenProblem(List<String> mavenLines) {
        boolean certificate = mavenLines.stream().anyMatch(line -> line.contains("PKIX"));
        mavenLines.stream()
                .filter(line -> line.startsWith("[ERROR]"))
                .filter(line -> !certificate || line.contains("PKIX"))
                .filter(line -> !line.matches("\\[ERROR\\]\\s*(?:|.*\\[Help \\d+\\].*http.*|To see the full.*"
                        + "|Re-run Maven.*|For more information.*|-> \\[Help.*)"))
                .distinct()
                .limit(certificate ? 1 : 12)
                .forEach(System.out::println);
        if (certificate) {
            System.out.println("Java does not trust the certificate of the download site: see Troubleshooting in README.md.");
        }
    }

    static void usage() {
        System.out.println("java Lab.java 15 jdkProxy   runs one experiment of lab 15");
        System.out.println("java Lab.java 15            runs every experiment of lab 15");
        System.out.println("java Lab.java 39 run        starts the application of lab 39 on http://127.0.0.1:" + PORT);
        System.out.println("java Lab.java 33 deps       shows the dependency tree of lab 33");
        System.out.println("java Lab.java 44 package    builds the jar or war of lab 44 and shows what is inside");
        System.out.println("java Lab.java 44 runjar     builds it and runs it with java -jar on http://127.0.0.1:" + PORT);
        System.out.println("java Lab.java help          shows this text");
        System.out.println();
        System.out.println("With Docker, write docker compose run --rm lab instead of java Lab.java, and");
        System.out.println("docker compose run --rm --service-ports lab 39 run to start an application (runjar too).");
    }
}

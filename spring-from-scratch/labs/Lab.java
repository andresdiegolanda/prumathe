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
        if (args.length == 2 && args[1].equals("run")) {
            return application(number, module);
        }
        return experiments(number, module, args.length == 2 ? args[1] : null);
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
        String target = System.getenv("LAB_TARGET");
        Path reports = (target == null ? module.resolve("target") : Paths.get(target)).resolve("surefire-reports");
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
        boolean hasMain = false;
        for (Path file : javaFiles(module.resolve("src/main/java"))) {
            hasMain |= Files.readString(file).contains("static void main(");
        }
        if (!hasMain) {
            System.out.println("Lab " + number + " has no application to run, only experiments.");
            return 2;
        }
        String address = System.getenv().getOrDefault("LAB_ADDRESS", "127.0.0.1");
        System.out.println("Lab " + number + " on http://127.0.0.1:" + PORT + " (stop it with Ctrl+C)");
        List<String> mavenLines = new ArrayList<>();
        int exit = maven(module, List.of("spring-boot:run"),
                Map.of("SERVER_ADDRESS", address, "SERVER_PORT", PORT), mavenLines);
        if (exit != 0) {
            showMavenProblem(mavenLines);
            System.out.println("STOPPED: lab " + number + " run");
        }
        return exit == 0 ? 0 : 1;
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

        ProcessBuilder builder = new ProcessBuilder(command).redirectErrorStream(true);
        builder.environment().put("JAVA_HOME", System.getProperty("java.home"));
        builder.environment().putAll(environment);
        Process process = builder.start();
        process.getOutputStream().close();
        Runtime.getRuntime().addShutdownHook(new Thread(() -> stop(process)));
        try (BufferedReader output = new BufferedReader(new InputStreamReader(process.getInputStream()))) {
            for (String line = output.readLine(); line != null; line = output.readLine()) {
                if (MAVEN_LINE.matcher(line).matches()) {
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
        System.out.println("java Lab.java help          shows this text");
        System.out.println();
        System.out.println("With Docker, write docker compose run --rm lab instead of java Lab.java, and");
        System.out.println("docker compose run --rm --service-ports lab 39 run to start an application.");
    }
}

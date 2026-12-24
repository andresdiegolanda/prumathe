package course.lab;

import com.sun.source.tree.CompilationUnitTree;
import com.sun.source.tree.DirectiveTree;
import com.sun.source.tree.ExportsTree;
import com.sun.source.tree.ModuleTree;
import com.sun.source.tree.OpensTree;
import com.sun.source.tree.ProvidesTree;
import com.sun.source.tree.RequiresTree;
import com.sun.source.tree.Tree;
import com.sun.source.tree.UsesTree;
import com.sun.source.util.JavacTask;
import java.io.IOException;
import java.lang.module.Configuration;
import java.lang.module.FindException;
import java.lang.module.ModuleDescriptor;
import java.lang.module.ModuleFinder;
import java.lang.module.ModuleReference;
import java.lang.module.ResolutionException;
import java.lang.module.ResolvedModule;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HexFormat;
import java.util.List;
import java.util.Set;
import java.util.TreeMap;
import java.util.TreeSet;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import javax.tools.ToolProvider;

/**
 * A program that is a folder: its sources, in one or more modules, and run.txt, the commands that
 * compile it and run it, one per line. The commands run in a copy of the folder that is new each
 * time and goes away afterwards, so what they write never stays beside the sources. What the
 * folder did is what its last command did.
 *
 * <p>Its recording has a step per command: what it printed, the files there are after it, the
 * modules as their module-info.java declares them, asked to the compiler, and which one reads
 * which, asked to the JDK that resolves them.
 */
final class Project {
  static final String COMMANDS = "run.txt";
  private static final int SECONDS = 60;
  private static final Pattern PROBLEM = Pattern.compile("^(\\S+\\.java):(\\d+): error: (.*)$", Pattern.MULTILINE);
  private static final Pattern THROWN = Pattern.compile("^Exception in thread \"main\" ([\\w.$]+)(?:: (.*))?$", Pattern.MULTILINE);
  private static final Pattern ROOTS = Pattern.compile("(?:^|\\s)(?:-m\\s+([\\w.]+)|--add-modules\\s+([\\w.,]+))");
  private static final Pattern PATHS = Pattern.compile("(?:^|\\s)(?:-p|--module-path)\\s+(\\S+)");

  /** What one command printed, on either output, and how it ended. */
  record Run(String command, int exit, String out) {
    String json() { return "{\"run\":" + Runner.quote(command) + ",\"exit\":" + exit + ",\"out\":" + Runner.quote(out) + "}"; }
  }

  private Project() {}

  static boolean is(Path folder) { return Files.isRegularFile(folder.resolve(COMMANDS)); }

  /** A project can ask run.txt to show only some of its files: a scene has room for few lines. The others are named under them. */
  private static final String SHOW = "# show ";

  /** The files of a project in the order in which they are shown: module by module, and first what each one declares. */
  static List<String> files(Path folder) throws IOException {
    try (var walk = Files.walk(folder)) {
      return walk.filter(Files::isRegularFile).map(p -> folder.relativize(p).toString().replace('\\', '/')).filter(f -> !f.equals(COMMANDS))
          .sorted(Comparator.comparing((String f) -> f.contains("/") ? f.substring(0, f.indexOf('/')) : "").thenComparing(f -> !f.endsWith("module-info.java")).thenComparing(f -> f)).toList();
    }
  }

  private static String read(Path file) throws IOException { return Files.readString(file, StandardCharsets.UTF_8).replace("\r\n", "\n").stripTrailing(); }

  static List<String> commands(Path folder) throws IOException { return read(folder.resolve(COMMANDS)).lines().filter(l -> !l.isBlank() && !l.startsWith("#")).toList(); }

  private static List<String> chosen(Path folder) throws IOException {
    return read(folder.resolve(COMMANDS)).lines().filter(l -> l.startsWith(SHOW)).findFirst().map(l -> List.of(l.substring(SHOW.length()).trim().split("\\s+"))).orElse(files(folder));
  }

  /** The project as one text: each file under its name. It is what a question shows, and a scene, when it does not choose. */
  static String shown(Path folder, List<String> files) throws IOException {
    List<String> parts = new ArrayList<>();
    for (String f : files) parts.add("// " + f + "\n" + read(folder.resolve(f)));
    return String.join("\n", parts);
  }

  /** The hash of what is shown and of the commands. */
  private static String sha(Path folder) throws Exception {
    String all = shown(folder, files(folder)) + "\n" + commands(folder).stream().map(c -> "$ " + c + "\n").collect(Collectors.joining());
    return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(all.getBytes(StandardCharsets.UTF_8)));
  }

  private static Path copy(Path folder) throws IOException {
    Path work = Files.createTempDirectory("lab");
    try (var walk = Files.walk(folder)) {
      for (Path p : walk.filter(Files::isRegularFile).toList()) {
        Path to = work.resolve(folder.relativize(p).toString());
        Files.createDirectories(to.getParent());
        Files.copy(p, to);
      }
    }
    Files.delete(work.resolve(COMMANDS));
    return work;
  }

  /** Runs one command as the terminal of the kit would, with both outputs together. */
  private static Run run(String command, Path work) throws Exception {
    Process process = new ProcessBuilder("bash", "-c", command).directory(work.toFile()).redirectErrorStream(true).start();
    process.getOutputStream().close();
    CompletableFuture<String> out = CompletableFuture.supplyAsync(() -> Runner.text(process.getInputStream()));
    if (!process.waitFor(SECONDS, TimeUnit.SECONDS)) {
      process.destroyForcibly();
      throw new IllegalStateException("does not end: " + command);
    }
    return new Run(command, process.exitValue(), Runner.steady(out.get()));
  }

  /** The line of the record of a project. Its kind is the one of its last command, as if it were a program of one file. */
  static String record(Path folder) throws Exception {
    Path work = copy(folder);
    try {
      List<Run> runs = new ArrayList<>();
      for (String command : commands(folder)) runs.add(run(command, work));
      Run last = runs.get(runs.size() - 1);
      StringBuilder b = new StringBuilder("{\"file\":").append(Runner.quote(folder.getFileName().toString())).append(",\"sha256\":\"").append(sha(folder)).append("\",\"kind\":");
      Matcher problem = PROBLEM.matcher(last.out()), thrown = THROWN.matcher(last.out());
      if (last.exit() == 0) {
        b.append("\"prints\",\"out\":").append(Runner.quote(last.out()));
      } else if (problem.find()) {
        List<String> errors = new ArrayList<>();
        do {
          errors.add("{\"code\":\"javac\",\"file\":" + Runner.quote(problem.group(1)) + ",\"line\":" + problem.group(2) + ",\"message\":" + Runner.quote(problem.group(3)) + "}");
        } while (problem.find());
        b.append("\"compile-error\",\"errors\":[").append(String.join(",", errors)).append(']');
      } else if (thrown.find()) {
        b.append("\"throws\",\"exception\":").append(Runner.quote(thrown.group(1)));
        if (thrown.group(2) != null) b.append(",\"message\":").append(Runner.quote(thrown.group(2)));
        b.append(",\"line\":0,\"out\":").append(Runner.quote(last.out().substring(0, thrown.start())));
      } else {
        b.append("\"exit\",\"exit\":").append(last.exit()).append(",\"out\":").append(Runner.quote(last.out()));
      }
      return b.append(",\"runs\":[").append(runs.stream().map(Run::json).collect(Collectors.joining(","))).append("]}").toString();
    } finally {
      Runner.delete(work);
    }
  }

  /** The record in words, for the terminal. */
  static String summary(String json) {
    int commands = json.split("\"run\":", -1).length - 1;
    Matcher kind = Pattern.compile("\"kind\":\"([\\w-]+)\"").matcher(json);
    kind.find();
    String ends = switch (kind.group(1)) {
      case "prints" -> "the last one ends well";
      case "compile-error" -> "the last one does not compile";
      case "throws" -> "the last one throws an exception";
      default -> "the last one ends with an error";
    };
    return "runs " + commands + " command" + (commands == 1 ? "" : "s") + ": " + ends;
  }

  // ---------------------------------------------------------------- its recording

  static String trace(Path folder) throws Exception {
    Path work = copy(folder);
    try {
      List<String> chosen = chosen(folder), source = shown(folder, chosen).lines().toList();
      StringBuilder b = new StringBuilder("{\"file\":").append(Runner.quote(folder.getFileName().toString())).append(",\"jdk\":").append(Runner.quote(Runtime.version().toString()));
      b.append(",\"sha256\":\"").append(sha(folder)).append("\",\"project\":true,\"source\":[").append(source.stream().map(Runner::quote).collect(Collectors.joining(","))).append("],\"others\":[").append(files(folder).stream().filter(f -> !chosen.contains(f)).map(Runner::quote).collect(Collectors.joining(","))).append("]");
      b.append(",\"declared\":[").append(String.join(",", declared(folder))).append("],\"kind\":\"runs\",\"truncated\":false,\"steps\":[");
      String files = left(work), reads = null;
      b.append(step(0, null, files, null));
      for (String command : commands(folder)) {
        Run run = run(command, work);
        // What a compilation that failed left is not whole, and which classes it got to write before the error changes from one run to the next.
        boolean stopped = run.exit() != 0 && command.startsWith("javac ");
        if (!stopped) files = left(work);
        String now = stopped ? null : reads(command, work);
        if (now != null) reads = now;
        Matcher problem = PROBLEM.matcher(run.out());
        b.append(',').append(step(run.exit() != 0 && problem.find() ? line(folder, source, problem.group(1), Integer.parseInt(problem.group(2))) : 0, run, files, reads));
      }
      return b.append("]}").toString();
    } finally {
      Runner.delete(work);
    }
  }

  private static String step(int line, Run run, String files, String reads) {
    return "{\"line\":" + line + ",\"stack\":[],\"statics\":[],\"heap\":[],\"out\":" + Runner.quote(run == null ? "" : run.out()) + (run == null ? "" : ",\"run\":" + Runner.quote(run.command()) + ",\"exit\":" + run.exit()) + ",\"files\":" + files + (reads == null ? "" : ",\"reads\":" + reads) + "}";
  }

  /** The names of the files after a command. The inside of a runtime image is of the JDK: only its name. */
  private static String left(Path work) throws IOException {
    Set<String> all = new TreeSet<>();
    try (var walk = Files.walk(work)) {
      for (Path p : walk.filter(p -> !p.equals(work)).toList()) {
        String name = work.relativize(p).toString();
        String image = name;
        for (Path up = p; !up.equals(work); up = up.getParent()) if (Files.exists(up.resolve("lib/modules")) || Files.exists(up.resolve("release"))) image = work.relativize(up) + "/";
        if (!image.equals(name)) all.add(image);
        else if (Files.isRegularFile(p)) all.add(name);
      }
    }
    return "[" + all.stream().map(Runner::quote).collect(Collectors.joining(",")) + "]";
  }

  /** The line of the text that is shown where a line of a file is. */
  private static int line(Path folder, List<String> source, String file, int line) throws IOException {
    String name = files(folder).stream().filter(f -> file.equals(f) || file.endsWith("/" + f) || f.endsWith("/" + file)).findFirst().orElse(null);
    return name == null || !source.contains("// " + name) ? 0 : source.indexOf("// " + name) + 1 + line;
  }

  /** Each module as its module-info.java declares it. */
  private static List<String> declared(Path folder) throws IOException {
    List<String> all = new ArrayList<>();
    for (String f : files(folder)) {
      if (!f.endsWith("module-info.java")) continue;
      JavacTask task = (JavacTask) ToolProvider.getSystemJavaCompiler().getTask(null, null, d -> { }, null, null, List.of(new Runner.Source("module-info", read(folder.resolve(f)))));
      for (CompilationUnitTree unit : task.parse()) {
        ModuleTree module = unit.getModule();
        if (module == null) continue;
        List<String> requires = new ArrayList<>(), exports = new ArrayList<>(), opens = new ArrayList<>(), provides = new ArrayList<>(), uses = new ArrayList<>();
        for (DirectiveTree d : module.getDirectives()) {
          if (d instanceof RequiresTree r) requires.add("[" + Runner.quote(r.getModuleName().toString()) + ",\"" + (r.isStatic() ? r.isTransitive() ? "static transitive" : "static" : r.isTransitive() ? "transitive" : "") + "\"]");
          if (d instanceof ExportsTree e) exports.add("[" + Runner.quote(e.getPackageName().toString()) + "," + names(e.getModuleNames()) + "]");
          if (d instanceof OpensTree o) opens.add("[" + Runner.quote(o.getPackageName().toString()) + "," + names(o.getModuleNames()) + "]");
          if (d instanceof ProvidesTree p) provides.add("[" + Runner.quote(p.getServiceName().toString()) + "," + names(p.getImplementationNames()) + "]");
          if (d instanceof UsesTree u) uses.add(Runner.quote(u.getServiceName().toString()));
        }
        String root = f.contains("/") ? f.substring(0, f.lastIndexOf('/') + 1) : "";
        Set<String> packages = new TreeSet<>();
        for (String s : files(folder)) if (s.startsWith(root) && s.endsWith(".java") && s.substring(root.length()).contains("/")) packages.add(s.substring(root.length(), s.lastIndexOf('/')).replace('/', '.'));
        all.add("{\"name\":" + Runner.quote(module.getName().toString()) + (module.getModuleType() == ModuleTree.ModuleKind.OPEN ? ",\"open\":true" : "") + ",\"packages\":[" + packages.stream().map(Runner::quote).collect(Collectors.joining(",")) + "],\"requires\":[" + String.join(",", requires) + "],\"exports\":[" + String.join(",", exports) + "],\"opens\":[" + String.join(",", opens) + "],\"provides\":[" + String.join(",", provides) + "],\"uses\":[" + String.join(",", uses) + "]}");
      }
    }
    return all;
  }

  private static String names(List<? extends Tree> names) { return "[" + (names == null ? "" : names.stream().map(n -> Runner.quote(n.toString())).collect(Collectors.joining(","))) + "]"; }

  /** Which module reads which, for the modules of the path of a command, or of the folder where javac left them; null when there is none. A java command starts from its own modules, and brings the ones that provide what they use. */
  private static String reads(String command, Path work) {
    List<Path> path = new ArrayList<>();
    for (Matcher m = PATHS.matcher(command); m.find(); ) for (String one : m.group(1).split(":")) path.add(work.resolve(one));
    Matcher out = Pattern.compile("^javac .*-d (\\S+) .*--module-source-path").matcher(command + " ");
    if (out.find()) path.add(work.resolve(out.group(1)));
    if (path.isEmpty()) return null;
    try {
      ModuleFinder finder = ModuleFinder.of(path.toArray(Path[]::new));
      Set<ModuleReference> found = finder.findAll();
      if (found.isEmpty()) return null;
      Set<String> names = found.stream().map(r -> r.descriptor().name()).collect(Collectors.toCollection(TreeSet::new));
      Set<String> roots = new TreeSet<>();
      for (Matcher m = ROOTS.matcher(command); m.find(); ) roots.addAll(List.of((m.group(1) != null ? m.group(1) : m.group(2)).split(",")));
      boolean runs = command.startsWith("java ") && !roots.isEmpty();
      List<Configuration> boot = List.of(ModuleLayer.boot().configuration());
      Configuration all = runs ? Configuration.resolveAndBind(finder, boot, ModuleFinder.of(), roots) : Configuration.resolve(finder, boot, ModuleFinder.of(), names);
      TreeMap<String, String> rows = new TreeMap<>();
      for (ResolvedModule m : all.modules()) {
        ModuleDescriptor d = m.reference().descriptor();
        String to = m.reads().stream().map(ResolvedModule::name).filter(names::contains).sorted().map(Runner::quote).collect(Collectors.joining(","));
        rows.put(m.name(), "{\"name\":" + Runner.quote(m.name()) + (d.isAutomatic() ? ",\"automatic\":true" : "") + ",\"reads\":[" + to + "]}");
      }
      return "[" + String.join(",", rows.values()) + "]";
    } catch (FindException | ResolutionException notWhole) {
      return null;
    }
  }
}

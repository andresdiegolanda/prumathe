package course.lab;

import com.sun.source.tree.ClassTree;
import com.sun.source.tree.CompilationUnitTree;
import com.sun.source.tree.MethodTree;
import com.sun.source.tree.Tree;
import com.sun.source.util.JavacTask;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HexFormat;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.lang.model.element.Modifier;
import javax.tools.Diagnostic;
import javax.tools.DiagnosticCollector;
import javax.tools.JavaCompiler;
import javax.tools.JavaFileObject;
import javax.tools.SimpleJavaFileObject;
import javax.tools.StandardJavaFileManager;
import javax.tools.StandardLocation;
import javax.tools.ToolProvider;

/**
 * Compiles one source file with the compiler of this JDK, runs it in another JVM and says what
 * happened: it printed something, it threw an exception, it did not compile, or it was still
 * running when its time was over.
 *
 * <p>A program with several threads can print something else each time. The lines where that
 * happens start with a tilde and a space, and the result keeps only the tilde: how many there
 * are counts, and what they say does not.
 */
final class Runner {
  /** How long a program may run before it is stopped. */
  static final int SECONDS = 10;

  private static final Pattern THROWN = Pattern.compile("^Exception in thread \"main\" ([\\w.$]+)(?:: (.*))?$", Pattern.MULTILINE);
  /** A frame of the program: the ones of the JDK name their module, with a slash. */
  private static final Pattern FRAME = Pattern.compile("^\\s+at [\\w.$<>]+\\(\\w+\\.java:(\\d+)\\)", Pattern.MULTILINE);

  /** One compiler error: its key, which does not depend on the language, its line and its text. */
  record Problem(String code, long line, String message) {}

  /** What one source file did. The kind is prints, throws, compile-error, exit, timeout or no-main. */
  record Result(String file, String sha256, String kind, String out, String exception, String message, long line, int exit, List<Problem> errors) {

    /** One line of JSON, always with the same fields in the same order, so that two results compare as text. */
    String json() {
      StringBuilder b = new StringBuilder("{\"file\":").append(quote(file)).append(",\"sha256\":").append(quote(sha256)).append(",\"kind\":").append(quote(kind));
      switch (kind) {
        case "prints" -> b.append(",\"out\":").append(quote(out));
        case "throws" -> {
          b.append(",\"exception\":").append(quote(exception));
          if (message != null) b.append(",\"message\":").append(quote(message));
          b.append(",\"line\":").append(line).append(",\"out\":").append(quote(out));
        }
        case "compile-error" -> {
          b.append(",\"errors\":[");
          for (int i = 0; i < errors.size(); i++) {
            Problem p = errors.get(i);
            b.append(i == 0 ? "" : ",").append("{\"code\":").append(quote(p.code())).append(",\"line\":").append(p.line()).append(",\"message\":").append(quote(p.message())).append('}');
          }
          b.append(']');
        }
        case "exit" -> b.append(",\"exit\":").append(exit).append(",\"out\":").append(quote(out));
        case "timeout" -> b.append(",\"out\":").append(quote(out));
        default -> { }
      }
      return b.append('}').toString();
    }

    /** The same result in words, for the terminal. */
    String summary() {
      return switch (kind) {
        case "prints" -> out.isEmpty() ? "prints nothing" : "prints: " + firstLine(out);
        case "throws" -> "throws " + exception + (message == null ? "" : ": " + message) + " (line " + line + ")";
        case "compile-error" -> "does not compile: " + errors.get(0).message() + " (line " + errors.get(0).line() + ")" + (errors.size() > 1 ? ", and " + (errors.size() - 1) + " more" : "");
        case "exit" -> "ends with exit code " + exit;
        case "timeout" -> "does not end in " + SECONDS + " s" + (out.isEmpty() ? "" : "; prints: " + firstLine(out));
        default -> "compiles, and has no main method to run";
      };
    }

    private static String firstLine(String text) {
      String[] lines = text.strip().split("\n");
      return lines[0] + (lines.length > 1 ? " (and " + (lines.length - 1) + " more line" + (lines.length > 2 ? "s" : "") + ")" : "");
    }
  }

  /** The source in memory, under the file name the compiler expects for it. */
  static class Source extends SimpleJavaFileObject {
    private final String text;

    Source(String type, String text) {
      super(URI.create("string:///" + type.replace('.', '/') + ".java"), Kind.SOURCE);
      this.text = text;
    }

    @Override
    public CharSequence getCharContent(boolean ignoreEncodingErrors) {
      return text;
    }
  }

  /** The names the file declares: its package, its public type, its first type and the type with main. */
  private record Names(String pack, String publicType, String firstType, String mainType) {}

  /** A source file compiled into a folder of its own: its classes and its main class, or its errors. The unit is the name the compiler expects for it. */
  record Compiled(String name, String unit, String sha256, String source, Path work, String main, List<Problem> errors) {}

  static Compiled compile(Path file) throws Exception {
    String name = file.getFileName().toString();
    // The same text on every platform: a checkout with CRLF is the same fragment.
    String source = Files.readString(file, StandardCharsets.UTF_8).replace("\r\n", "\n");
    String sha = HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(source.getBytes(StandardCharsets.UTF_8)));
    JavaCompiler javac = ToolProvider.getSystemJavaCompiler();
    Names names = names(javac, source);
    String unit = names.publicType() != null ? names.publicType() : names.firstType() != null ? names.firstType() : name.replaceFirst("\\.java$", "");
    String qualified = names.pack().isEmpty() ? unit : names.pack() + "." + unit;
    Path work = Files.createTempDirectory("lab");
    DiagnosticCollector<JavaFileObject> seen = new DiagnosticCollector<>();
    boolean compiled;
    try (StandardJavaFileManager files = javac.getStandardFileManager(seen, Locale.ENGLISH, StandardCharsets.UTF_8)) {
      files.setLocationFromPaths(StandardLocation.CLASS_OUTPUT, List.of(work));
      compiled = javac.getTask(null, files, seen, List.of("-g"), null, List.of(new Source(qualified, source))).call();
    }
    List<Problem> errors = new ArrayList<>();
    if (!compiled) {
      for (Diagnostic<? extends JavaFileObject> d : seen.getDiagnostics()) {
        if (d.getKind() == Diagnostic.Kind.ERROR) errors.add(new Problem(d.getCode(), d.getLineNumber(), d.getMessage(Locale.ENGLISH)));
      }
    }
    String main = names.mainType() == null ? null : names.pack().isEmpty() ? names.mainType() : names.pack() + "." + names.mainType();
    return new Compiled(name, qualified, sha, source, work, main, errors);
  }

  static void delete(Path work) throws IOException {
    try (var walk = Files.walk(work)) {
      walk.sorted(Comparator.reverseOrder()).forEach(p -> p.toFile().delete());
    }
  }

  static Result run(Path file) throws Exception {
    Compiled c = compile(file);
    try {
      if (!c.errors().isEmpty()) return new Result(c.name(), c.sha256(), "compile-error", "", null, null, 0, 0, c.errors());
      if (c.main() == null) return new Result(c.name(), c.sha256(), "no-main", "", null, null, 0, 0, List.of());
      Path ground = ground(file);
      try {
        return execute(c.name(), c.sha256(), c.work(), c.main(), ground, input(file));
      } finally {
        delete(ground);
      }
    } finally {
      delete(c.work());
    }
  }

  /** The folder beside the programs with the files they read. */
  static final String DATA = "data";

  /** A new folder where a program runs, with a copy of the files of data. What it writes goes there, and goes away with it. */
  static Path ground(Path file) throws IOException {
    Path ground = Files.createTempDirectory("run"), data = file.resolveSibling(DATA);
    if (!Files.isDirectory(data)) return ground;
    try (var walk = Files.walk(data)) {
      for (Path p : walk.toList()) {
        Path to = ground.resolve(data.relativize(p).toString());
        if (Files.isDirectory(p)) Files.createDirectories(to);
        else if (!p.toString().endsWith(".in")) Files.copy(p, to);
      }
    }
    return ground;
  }

  /** What a program finds in its input: data/Name.in, or nothing. */
  static Path input(Path file) {
    Path in = file.resolveSibling(DATA).resolve(file.getFileName().toString().replaceFirst("\\.java$", ".in"));
    return Files.exists(in) ? in : null;
  }

  /** The hash of the files of data, or null when there are none. */
  static String data(Path folder) throws Exception {
    Path data = folder.resolve(DATA);
    if (!Files.isDirectory(data)) return null;
    MessageDigest digest = MessageDigest.getInstance("SHA-256");
    try (var walk = Files.walk(data)) {
      for (Path p : walk.filter(Files::isRegularFile).sorted(Comparator.comparing(p -> data.relativize(p).toString().replace('\\', '/'))).toList()) {
        digest.update((data.relativize(p).toString().replace('\\', '/') + "\n" + Files.readString(p, StandardCharsets.UTF_8).replace("\r\n", "\n") + "\n").getBytes(StandardCharsets.UTF_8));
      }
    }
    return HexFormat.of().formatHex(digest.digest());
  }

  /** Runs the compiled class in its own JVM, with the language, the country and the time zone fixed. */
  private static Result execute(String name, String sha, Path work, String main, Path ground, Path input) throws Exception {
    String java = Path.of(System.getProperty("java.home"), "bin", "java").toString();
    Process process = new ProcessBuilder(java, "-Duser.language=en", "-Duser.country=US", "-Duser.timezone=UTC", "-Dstdout.encoding=UTF-8", "-Dstderr.encoding=UTF-8", "-cp", work + File.pathSeparator + ground, main)
        .directory(ground.toFile())
        .start();
    try (var to = process.getOutputStream()) {
      if (input != null) Files.copy(input, to);
    }
    CompletableFuture<String> out = CompletableFuture.supplyAsync(() -> text(process.getInputStream()));
    CompletableFuture<String> err = CompletableFuture.supplyAsync(() -> text(process.getErrorStream()));
    if (!process.waitFor(SECONDS, TimeUnit.SECONDS)) {
      process.destroyForcibly();
      return new Result(name, sha, "timeout", steady(out.get()), null, null, 0, 0, List.of());
    }
    String printed = steady(out.get());
    int exit = process.exitValue();
    if (exit == 0) return new Result(name, sha, "prints", printed, null, null, 0, 0, List.of());
    String trace = err.get();
    Matcher thrown = THROWN.matcher(trace);
    if (!thrown.find()) return new Result(name, sha, "exit", printed, null, null, 0, exit, List.of());
    Matcher frame = FRAME.matcher(trace.substring(thrown.end()));
    return new Result(name, sha, "throws", printed, thrown.group(1), thrown.group(2), frame.find() ? Long.parseLong(frame.group(1)) : 0, exit, List.of());
  }

  /** What a program printed, without what its marked lines say. */
  static String steady(String printed) { return printed.replaceAll("(?m)^~ .*$", "~"); }

  private static Names names(JavaCompiler javac, String source) throws IOException {
    JavacTask task = (JavacTask) javac.getTask(null, null, d -> { }, null, null, List.of(new Source("Unit", source)));
    String pack = "", publicType = null, firstType = null, mainType = null;
    for (CompilationUnitTree unit : task.parse()) {
      if (unit.getPackageName() != null) pack = unit.getPackageName().toString();
      for (Tree declared : unit.getTypeDecls()) {
        if (!(declared instanceof ClassTree type)) continue;
        String name = type.getSimpleName().toString();
        if (firstType == null) firstType = name;
        if (publicType == null && type.getModifiers().getFlags().contains(Modifier.PUBLIC)) publicType = name;
        if (mainType == null && hasMain(type)) mainType = name;
      }
    }
    return new Names(pack, publicType, firstType, mainType);
  }

  private static boolean hasMain(ClassTree type) {
    for (Tree member : type.getMembers()) {
      if (member instanceof MethodTree method
          && method.getName().contentEquals("main")
          && method.getModifiers().getFlags().containsAll(List.of(Modifier.PUBLIC, Modifier.STATIC))
          && method.getParameters().size() == 1) return true;
    }
    return false;
  }

  static String text(InputStream stream) {
    try (stream) {
      return new String(stream.readAllBytes(), StandardCharsets.UTF_8).replace("\r\n", "\n");
    } catch (IOException e) {
      return "";
    }
  }

  /** The name of an array type as the code writes it: [I is int[]. */
  static String arrayName(String name) {
    if (!name.startsWith("[")) return Tracer.simple(name);
    String of = name.substring(1);
    return (of.startsWith("L") ? Tracer.simple(of.substring(1, of.length() - 1)) : of.startsWith("[") ? arrayName(of) : switch (of) {
      case "I" -> "int";
      case "J" -> "long";
      case "Z" -> "boolean";
      case "C" -> "char";
      case "D" -> "double";
      case "B" -> "byte";
      case "S" -> "short";
      default -> "float";
    }) + "[]";
  }

  static String quote(String text) {
    StringBuilder b = new StringBuilder("\"");
    for (char c : text.toCharArray()) {
      switch (c) {
        case '"' -> b.append("\\\"");
        case '\\' -> b.append("\\\\");
        case '\n' -> b.append("\\n");
        case '\t' -> b.append("\\t");
        default -> {
          if (c < 0x20) b.append(String.format("\\u%04x", (int) c));
          else b.append(c);
        }
      }
    }
    return b.append('"').toString();
  }
}

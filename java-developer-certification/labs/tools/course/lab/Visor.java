package course.lab;

import com.sun.net.httpserver.Headers;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.nio.file.FileVisitResult;
import java.nio.file.Files;
import java.nio.file.InvalidPathException;
import java.nio.file.LinkOption;
import java.nio.file.Path;
import java.nio.file.SimpleFileVisitor;
import java.nio.file.attribute.BasicFileAttributes;
import java.security.Security;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeSet;
import java.util.concurrent.Executors;
import java.util.concurrent.Semaphore;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * The live viewer: a page that draws the recording of a program with the drawing of the course.
 *
 * <p>It answers three things: the files of the page, the list of the programs that are in lessons,
 * and the recording of one of them, which is what lab trace prints. That one runs the program, so
 * the server is narrow about it: it answers only to its own address and to its own page, takes a
 * file only from inside lessons, runs one at a time in another JVM, and stops it when its time is
 * over. Nothing stays from one recording to the next: neither a process nor a file.
 *
 * <p>In the kit it runs in a container with no way out to any other network, and a container like
 * that cannot publish a port either. The door does: it is another container, which runs no program
 * and hands every connection over to this one.
 */
final class Visor {
  static final int PORT = 18099;
  /** How long a recording may take. A program that never ends is stopped here. */
  static final int SECONDS = 45;

  private static final Path LESSONS = Path.of("lessons");
  private static final Path PAGE = Path.of(System.getProperty("visor.page", "/opt/lab/visor"));
  /** The only place where a program can write, in the container of the kit. */
  private static final Path TMP = Path.of("/tmp");
  /** Whether this is that container, where there is nothing else than the viewer and what it runs. */
  private static final boolean KIT = System.getenv("VISOR_PORT") != null;
  private static final int REQUEST = 4_096, PROGRAM = 100_000, RECORDING = 24_000_000, LISTED = 2_000;

  private static final Map<String, String> TYPES = Map.of("html", "text/html; charset=utf-8", "css", "text/css; charset=utf-8", "js", "text/javascript; charset=utf-8", "svg", "image/svg+xml");
  private static final Pattern FILE = Pattern.compile("\"file\"\\s*:\\s*\"([^\"\\\\]*)\"");
  private static final Pattern MORE = Pattern.compile("\"more\"\\s*:\\s*\"([a-z,]*)\"");

  /** The address the browser has: another port when the kit publishes it in another one. */
  private final Set<String> hosts;
  /** One program at a time: the recorder starts up to three JVMs for each one. */
  private final Semaphore turn = new Semaphore(1);

  private Visor(int published) {
    hosts = Set.of("127.0.0.1:" + published, "localhost:" + published);
  }

  static void serve() throws IOException {
    // A request that does not arrive whole in these seconds is over. It is read before the server is made.
    System.setProperty("sun.net.httpserver.maxReqTime", "10");
    int published = Integer.parseInt(System.getenv().getOrDefault("VISOR_PORT", String.valueOf(PORT)));
    Visor visor = new Visor(published);
    HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
    // One thread for each request, so that a slow one makes no other wait. The door says how many there can be.
    server.setExecutor(Executors.newCachedThreadPool());
    server.createContext("/", visor::answer);
    server.start();
    System.out.println("The viewer is at http://127.0.0.1:" + published);
  }

  /** How many connections the door has open at a time, and how many seconds one can be silent: at its start, and later, which is more than a recording takes. */
  private static final int OPEN = 100, START = 10, SILENT = SECONDS + 30;

  /** The published port: whatever comes in goes to the viewer, and back. */
  static void door(String host) throws IOException {
    // The viewer can have another address when it starts again: it is asked for every time.
    Security.setProperty("networkaddress.cache.ttl", "0");
    Security.setProperty("networkaddress.cache.negative.ttl", "0");
    Semaphore room = new Semaphore(OPEN);
    try (ServerSocket door = new ServerSocket(PORT)) {
      while (true) {
        Socket in = door.accept();
        if (!room.tryAcquire()) {
          in.close();
          continue;
        }
        Thread.startVirtualThread(() -> {
          try (in) {
            hand(in, host);
          } catch (IOException | InterruptedException gone) {
            // One of the two is not there: the connection ends.
          } finally {
            room.release();
          }
        });
      }
    }
  }

  /** One connection, from its first byte: one that says nothing never gets to the viewer. */
  private static void hand(Socket in, String host) throws IOException, InterruptedException {
    in.setSoTimeout(START * 1000);
    int first = in.getInputStream().read();
    if (first < 0) return;
    in.setSoTimeout(SILENT * 1000);
    try (Socket out = new Socket()) {
      out.connect(new InetSocketAddress(host, PORT), START * 1000);
      out.setSoTimeout(SILENT * 1000);
      out.getOutputStream().write(first);
      Thread back = Thread.startVirtualThread(() -> pass(out, in));
      pass(in, out);
      back.join();
    }
  }

  private static void pass(Socket from, Socket to) {
    try {
      from.getInputStream().transferTo(to.getOutputStream());
      to.shutdownOutput();
    } catch (IOException gone) {
      // The other side has closed, or has been silent for too long.
    }
  }

  private void answer(HttpExchange x) throws IOException {
    try (x) {
      String method = x.getRequestMethod(), path = x.getRequestURI().getPath();
      if (!hosts.contains(String.valueOf(x.getRequestHeaders().getFirst("Host")))) refuse(x, 403, "This viewer answers only at its own address");
      else if (foreign(x)) refuse(x, 403, "This viewer answers only to its own page");
      else if (path.equals("/api/trace")) {
        if (method.equals("POST")) trace(x);
        else refuse(x, 405, "Ask for a recording with POST");
      } else if (!method.equals("GET") && !method.equals("HEAD")) refuse(x, 405, "Only GET here");
      else if (path.equals("/api/programs")) send(x, 200, "application/json", programs());
      else page(x, path);
    } catch (IOException gone) {
      // Whoever asked is not there any more.
    } catch (Exception e) {
      System.err.println(e);
    }
  }

  /** Whether another page is asking: its origin is not this one, or the browser says that it comes from another site. */
  private boolean foreign(HttpExchange x) {
    String origin = x.getRequestHeaders().getFirst("Origin"), site = x.getRequestHeaders().getFirst("Sec-Fetch-Site"), dest = x.getRequestHeaders().getFirst("Sec-Fetch-Dest");
    if (origin != null && hosts.stream().noneMatch(h -> origin.equals("http://" + h))) return true;
    // A link of a lesson opens the page from another site; nothing else is asked from there.
    return site != null && !Set.of("same-origin", "none").contains(site) && !("document".equals(dest) && x.getRequestMethod().equals("GET") && !x.getRequestURI().getPath().startsWith("/api/"));
  }

  // ---------------------------------------------------------------- the page

  private void page(HttpExchange x, String path) throws IOException {
    String name = path.equals("/") ? "index.html" : path.substring(1);
    String type = TYPES.get(name.substring(name.lastIndexOf('.') + 1));
    if (type == null || !name.matches("(course/)?[a-z]+\\.[a-z]+") || !Files.isRegularFile(PAGE.resolve(name))) refuse(x, 404, "No such page");
    else send(x, 200, type, Files.readAllBytes(PAGE.resolve(name)));
  }

  // ---------------------------------------------------------------- the programs

  /** Every program under lessons, the ones of the kit and the ones that whoever studies left there. */
  private static String programs() throws IOException {
    Set<String> found = new TreeSet<>();
    Files.walkFileTree(LESSONS, Set.of(), 4, new SimpleFileVisitor<>() {
      @Override
      public FileVisitResult preVisitDirectory(Path dir, BasicFileAttributes attributes) {
        if (dir.equals(LESSONS)) return FileVisitResult.CONTINUE;
        if (dir.getFileName().toString().startsWith(".") || dir.getFileName().toString().equals(Runner.DATA)) return FileVisitResult.SKIP_SUBTREE;
        if (!Project.is(dir)) return FileVisitResult.CONTINUE;
        found.add(shown(dir));
        return FileVisitResult.SKIP_SUBTREE;
      }

      @Override
      public FileVisitResult visitFile(Path file, BasicFileAttributes attributes) {
        if (attributes.isRegularFile() && file.toString().endsWith(".java")) found.add(shown(file));
        return found.size() < LISTED ? FileVisitResult.CONTINUE : FileVisitResult.TERMINATE;
      }

      @Override
      public FileVisitResult visitFileFailed(Path file, IOException e) { return FileVisitResult.CONTINUE; }
    });
    StringBuilder b = new StringBuilder("{\"jdk\":").append(Runner.quote(Runtime.version().toString())).append(",\"programs\":[");
    for (String one : found) b.append(b.charAt(b.length() - 1) == '[' ? "" : ",").append(Runner.quote(one));
    return b.append("]}").toString();
  }

  private static String shown(Path p) { return LESSONS.relativize(p).toString().replace('\\', '/'); }

  /** The program that was asked for, or null when it is not one, or it is not inside lessons: neither by its name nor through a link. */
  private static Path program(String asked) throws IOException {
    if (asked == null || asked.isBlank()) return null;
    try {
      Path p = LESSONS.resolve(asked).normalize(), root = LESSONS.toRealPath();
      if (!p.startsWith(LESSONS) || p.equals(LESSONS) || !Files.exists(p) || !p.toRealPath().startsWith(root)) return null;
      boolean project = Files.isDirectory(p) && Project.is(p);
      if (!project && !(Files.isRegularFile(p) && p.toString().endsWith(".java") && Files.size(p) <= PROGRAM)) return null;
      // Its files travel with it: the ones of the folder, or the ones of data that are beside it.
      Path with = project ? p : p.resolveSibling(Runner.DATA);
      if (Files.exists(with, LinkOption.NOFOLLOW_LINKS)) {
        try (var walk = Files.walk(with)) {
          for (Path one : (Iterable<Path>) walk::iterator) if (Files.isSymbolicLink(one) && !(Files.exists(one) && one.toRealPath().startsWith(root))) return null;
        }
      }
      return p;
    } catch (InvalidPathException none) {
      return null;
    }
  }

  // ---------------------------------------------------------------- a recording

  private void trace(HttpExchange x) throws Exception {
    String type = x.getRequestHeaders().getFirst("Content-Type");
    if (type == null || !type.startsWith("application/json")) {
      refuse(x, 415, "Ask with JSON");
      return;
    }
    byte[] body;
    try (InputStream in = x.getRequestBody()) {
      body = in.readNBytes(REQUEST + 1);
    }
    if (body.length > REQUEST) {
      refuse(x, 413, "Too long for the name of a program");
      return;
    }
    String text = new String(body, StandardCharsets.UTF_8);
    Matcher file = FILE.matcher(text), more = MORE.matcher(text);
    Path program = file.find() ? program(file.group(1)) : null;
    if (program == null) {
      send(x, 404, "application/json", no("file", "There is no such program inside lessons"));
      return;
    }
    List<String> extras = more.find() && !more.group(1).isEmpty() ? List.of(more.group(1).split(",")) : List.of();
    if (!Tracer.MORE.containsAll(extras)) {
      refuse(x, 400, "The recorder does not know what is asked for");
      return;
    }
    if (!turn.tryAcquire()) {
      send(x, 409, "application/json", no("busy", "Another program is being recorded"));
      return;
    }
    boolean clean = false;
    try {
      byte[] answer = record(program, extras);
      clean = clean();
      send(x, 200, "application/json", answer);
    } finally {
      if (!clean) again(x, program);
      turn.release();
    }
  }

  /** A program that cannot be taken away whole takes the container with it: Docker starts another one, empty. The answer goes out first. */
  private static void again(HttpExchange x, Path program) throws InterruptedException {
    x.close();
    System.err.println("Something was left of " + program + ": the viewer starts again");
    Thread.sleep(500);
    Runtime.getRuntime().halt(1);
  }

  private static String no(String why, String says) { return "{\"ok\":false,\"why\":\"" + why + "\",\"says\":" + Runner.quote(says) + "}"; }

  /** Runs lab trace in a JVM of its own, and gives what it printed; or why there is no recording. */
  private static byte[] record(Path program, List<String> extras) throws Exception {
    Path own = Files.createTempDirectory("visor"), out = own.resolve("out"), err = own.resolve("err");
    try {
      List<String> command = new ArrayList<>(List.of(Path.of(System.getProperty("java.home"), "bin", "java").toString(), "-Xmx256m", "-Djava.io.tmpdir=" + own, "-cp", System.getProperty("java.class.path"), "course.lab.Lab", "trace", program.toString()));
      command.addAll(extras);
      Process process = new ProcessBuilder(command).redirectOutput(out.toFile()).redirectError(err.toFile()).start();
      process.getOutputStream().close();
      boolean ended = process.waitFor(SECONDS, TimeUnit.SECONDS);
      stop(process);
      if (!ended) return bytes(no("time", "It did not end in " + SECONDS + " s, and it was stopped"));
      if (Files.size(out) > RECORDING) return bytes(no("size", "Its recording is too long to be drawn"));
      if (process.exitValue() != 0) return bytes(no("recorder", said(err)));
      byte[] head = bytes("{\"ok\":true,\"trace\":"), trace = Files.readAllBytes(out), all = new byte[head.length + trace.length + 1];
      System.arraycopy(head, 0, all, 0, head.length);
      System.arraycopy(trace, 0, all, head.length, trace.length);
      all[all.length - 1] = '}';
      return all;
    } finally {
      if (!KIT) Runner.delete(own);
    }
  }

  /** Stops the recorder, and with it the program and what the program started. */
  private static void stop(Process process) throws InterruptedException {
    List<ProcessHandle> left = new ArrayList<>(process.descendants().toList());
    left.add(process.toHandle());
    left.forEach(ProcessHandle::destroyForcibly);
    process.waitFor(5, TimeUnit.SECONDS);
  }

  /** Takes away what a program left in the container: the processes that hang from nobody, with the ones they go on starting, and its files. Whether nothing is left. */
  private static boolean clean() throws InterruptedException {
    if (!KIT) return true;
    Instant end = Instant.now().plusSeconds(5);
    List<ProcessHandle> left;
    while (!(left = ProcessHandle.allProcesses().filter(Visor::started).toList()).isEmpty()) {
      if (Instant.now().isAfter(end)) return false;
      left.forEach(ProcessHandle::destroyForcibly);
      Thread.sleep(20);
    }
    try (var walk = Files.walk(TMP)) {
      // The JVM of the viewer has a file of its own there.
      Path own = TMP.resolve("hsperfdata_" + System.getProperty("user.name"));
      Set<Path> stay = Set.of(TMP, own, own.resolve(String.valueOf(ProcessHandle.current().pid())));
      for (Path one : (Iterable<Path>) walk.sorted(Comparator.reverseOrder())::iterator) if (!stay.contains(one)) Files.delete(one);
      return true;
    } catch (IOException | UncheckedIOException closed) {
      return false;
    }
  }

  /** Whether a process is of a program: neither the first one of the container, nor this one, nor what comes from outside, as the health check does. */
  private static boolean started(ProcessHandle p) {
    if (p.pid() == 1 || p.equals(ProcessHandle.current())) return false;
    ProcessHandle top = p;
    for (var up = p.parent(); up.isPresent(); up = up.get().parent()) top = up.get();
    return top.pid() == 1;
  }

  /** What the recorder said when it could not, without the trace of its own code. */
  private static String said(Path err) throws IOException {
    String text = Files.readString(err, StandardCharsets.UTF_8);
    Matcher m = Pattern.compile("^Exception in thread \"main\" [\\w.$]+(?:: (.*))?$", Pattern.MULTILINE).matcher(text);
    if (m.find() && m.group(1) != null) return m.group(1);
    return text.lines().findFirst().orElse("The recorder ended with no recording");
  }

  // ---------------------------------------------------------------- the answers

  private static byte[] bytes(String text) { return text.getBytes(StandardCharsets.UTF_8); }

  private static void refuse(HttpExchange x, int status, String why) throws IOException { send(x, status, "text/plain; charset=utf-8", why + "\n"); }

  private static void send(HttpExchange x, int status, String type, String body) throws IOException { send(x, status, type, bytes(body)); }

  private static void send(HttpExchange x, int status, String type, byte[] body) throws IOException {
    Headers h = x.getResponseHeaders();
    h.set("Content-Type", type);
    h.set("Cache-Control", "no-store");
    h.set("X-Content-Type-Options", "nosniff");
    h.set("Referrer-Policy", "no-referrer");
    h.set("X-Frame-Options", "DENY");
    h.set("Cross-Origin-Resource-Policy", "same-origin");
    h.set("Content-Security-Policy", "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
    boolean head = x.getRequestMethod().equals("HEAD");
    x.sendResponseHeaders(status, head || body.length == 0 ? -1 : body.length);
    if (!head) x.getResponseBody().write(body);
  }
}

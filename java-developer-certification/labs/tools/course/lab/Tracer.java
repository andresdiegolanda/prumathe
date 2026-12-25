package course.lab;

import com.sun.jdi.AbsentInformationException;
import com.sun.jdi.ArrayReference;
import com.sun.jdi.ArrayType;
import com.sun.jdi.Bootstrap;
import com.sun.jdi.CharValue;
import com.sun.jdi.ClassNotLoadedException;
import com.sun.jdi.ClassType;
import com.sun.jdi.Field;
import com.sun.jdi.InterfaceType;
import com.sun.jdi.LocalVariable;
import com.sun.jdi.Location;
import com.sun.jdi.Method;
import com.sun.jdi.ObjectCollectedException;
import com.sun.jdi.ObjectReference;
import com.sun.jdi.PrimitiveValue;
import com.sun.jdi.ReferenceType;
import com.sun.jdi.StackFrame;
import com.sun.jdi.StringReference;
import com.sun.jdi.ThreadReference;
import com.sun.jdi.Type;
import com.sun.jdi.Value;
import com.sun.jdi.VirtualMachine;
import com.sun.jdi.connect.Connector;
import com.sun.jdi.connect.LaunchingConnector;
import com.sun.jdi.event.BreakpointEvent;
import com.sun.jdi.event.ClassPrepareEvent;
import com.sun.jdi.event.Event;
import com.sun.jdi.event.EventSet;
import com.sun.jdi.event.ExceptionEvent;
import com.sun.jdi.event.MethodExitEvent;
import com.sun.jdi.event.StepEvent;
import com.sun.jdi.event.VMDeathEvent;
import com.sun.jdi.event.VMDisconnectEvent;
import com.sun.jdi.request.ClassPrepareRequest;
import com.sun.jdi.request.EventRequest;
import com.sun.jdi.request.EventRequestManager;
import com.sun.jdi.request.ExceptionRequest;
import com.sun.jdi.request.MethodExitRequest;
import com.sun.jdi.request.StepRequest;
import java.io.BufferedInputStream;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.temporal.ChronoUnit;
import java.time.zone.ZoneOffsetTransition;
import java.time.zone.ZoneRules;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Deque;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.TreeSet;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Runs one source file under the debugging interface of the JDK (JDI) and records, line by line,
 * what memory holds: the frames with their variables, the static fields of its classes, the
 * objects that can be reached, the ones that no longer can, and what the program has printed.
 * When a recording brings tape or flow, a loop that has all its code in one line gives a step for
 * each of its turns ({@link Turns}); otherwise its line is one step, as any other.
 *
 * <p>A step says which line has just run and shows memory right after it. A line that calls a
 * method of the program gives a step when the call opens its frame and another when the line ends.
 * The first step is the program about to run its first line. Objects get small numbers in the
 * order they are first seen, so that two recordings of the same program are the same text.
 *
 * <p>An object that no variable leads to is gone, unless an object of the JDK that a variable leads
 * to still has it: then it says which one (held). A list does not have to be opened for that.
 *
 * <p>Four things about an object are asked to the program itself, because nothing else knows
 * them: whether a String is the one the pool keeps for a literal of the program (pool), whether
 * a wrapper is the one that valueOf hands out for its value (cache), the message of an
 * exception, and what the toString of a StringBuilder or of an object of java.time answers
 * (said). And an object that a method of String or of java.time hands to a line of the
 * program, and that the line stores nowhere, is recorded as well (unheld): that is how a result
 * nobody keeps gets into the drawing.
 *
 * <p>A recording can bring more: tape, how the expressions of each line were evaluated, and flow,
 * the lines of each decision and of each loop, both from {@link Evaluator}; and zones, the changes
 * of hour of the zones of the program near its instants, as this JDK has them. With classes, each
 * step says which classes of the program are initialized or being initialized, and what runs then
 * is recorded line by line too. With chain, an object says the classes it is made of, from Object
 * down; with told, a step says what each method of the classes of the program answered since the
 * step before, and whether the program or the JDK had asked. The rest comes from {@link Declared}
 * (members, records, calls and access), from {@link Lineage} (types, sends, overrides, tests,
 * funnels and generics), from {@link Bodies} (tries, risks, functions, joins and logs) and from
 * {@link Pipes} (pipes), and is there even when the program does not compile.
 *
 * <p>With inside, a collection of the JDK says what it keeps, read from its own fields: the array
 * of a list, with its spare boxes, the buckets of a map, the nodes of a tree, the row of a deque,
 * the value of an Optional, and what a view looks at. The elements that are objects of the program
 * are reached through it. With pipes, the line of a terminal operation says which element went
 * through which station, in order, and the lines that ran inside it have no step of their own.
 *
 * <p>With unwind, a throw is a step of its own: the whole stack is still there, and thrown says the
 * frames the exception will go through and the line where something waits for it. While no variable
 * holds the exception the steps say it is flying; and every exception says its message, its cause
 * and the ones it carries as suppressed. With lambdas, the object of a lambda says its line and
 * what it captured, with the names of the program. With loggers, a step says the level, the parent
 * and the handlers of each logger the program names, and of the root one.
 *
 * <p>With threads, a program with several is recorded by {@link Weaver}: one goes on at a time, in
 * an order that is always the same, and each step has the frames of all of them, what each one is
 * doing, and who has each monitor.
 *
 * <p>With io, the program runs in a folder of its own, and a step says which files there are in it
 * and what they hold; and a stream, a Path, a Locale and a bundle say what {@link Wires} reads in
 * them. A program that is a folder is recorded by {@link Project}, a step per command.
 *
 * <p>An object of an inner class keeps the object it was created from in a field that the compiler
 * adds, and an object of a local class the variables it captured: those are recorded as fields.
 */
final class Tracer {
  /** A recording stops here: a model shows a few lines, never a long run. */
  static final int MAX_STEPS = 300;
  /** How many answers of String, or of java.time, are listened to in one line: the first + of Strings of a program needs some 15000. Once a line has gone over it, the next ones get less, or the recording would take too long. */
  private static final int LISTENED = 20_000, AFTER = 5_000;
  /** How many each one gets in the next line, once it went over it, and how many it has given since the last step. */
  private final Map<EventRequest, Integer> most = new HashMap<>(), heard = new HashMap<>();

  /** What a recording can bring besides memory. */
  static final Set<String> MORE = Set.of("tape", "flow", "zones", "classes", "chain", "told", "unwind", "lambdas", "loggers", "members", "records", "calls", "access", "types", "sends", "overrides", "tests", "funnels", "generics", "tries", "risks", "functions", "joins", "logs", "inside", "pipes", "threads", "io");

  private static final List<String> JDK = List.of("java.*", "javax.*", "jdk.*", "sun.*", "com.sun.*");
  private static final Set<String> BOXES = Set.of("java.lang.Integer", "java.lang.Long", "java.lang.Short", "java.lang.Byte", "java.lang.Character", "java.lang.Boolean", "java.lang.Double", "java.lang.Float");
  /** The classes of the JDK whose methods answer with another object instead of changing theirs. */
  private static final List<String> RETURNS = List.of("java.lang.String", "java.time.*");

  final Set<String> types = new TreeSet<>();
  private final Set<String> literals = new HashSet<>();
  private final Map<Integer, Boolean> shared = new HashMap<>();
  private ThreadReference thread;
  /** Who decides which thread goes on, when a program with several is recorded. */
  Weaver weaver;
  private final Map<Long, Integer> numbers = new LinkedHashMap<>();
  private final Map<Integer, String> last = new LinkedHashMap<>();
  private Set<Integer> before = new HashSet<>();
  /** The objects that a call has just let go, with the depth of the frame whose line is still open: that line can still have them. */
  private final Map<Integer, Integer> flight = new HashMap<>();
  /** Every object that has a number. */
  private final Map<Integer, ObjectReference> objects = new HashMap<>();
  /** The objects that some variable had in the last step, with nothing in between. */
  private Set<Integer> hands = Set.of();
  /** The returns whose value waits for a finally or for the resources of a try. */
  private List<Evaluator.Late> lates = List.of();
  /** The values that are waiting now, the last one first. */
  private final Deque<Wait> waits = new ArrayDeque<>();
  /** One of them: its return, how many frames there were, the first step where it waits, the objects it can be, and in its method, the instruction that stored it and the one that returns it, or -1 when a finally never lets it get there. */
  private record Wait(Evaluator.Late late, int depth, int step, List<Integer> value, Method method, int from, int to) {
    boolean has(Location at) { return at.method().equals(method) && at.codeIndex() > from && (to < 0 ? late.ends(at.lineNumber()) : at.codeIndex() <= to); }
  }
  /** What each variable of the last frame had in the last step. */
  private Map<String, Integer> names = Map.of();
  /** The lines where a catch starts. */
  private final Set<Integer> catches = new HashSet<>();
  /** The line where each frame was in the last step. */
  private List<Integer> sat = List.of();
  /** Whether the step that is being told is the start of a method that the JDK calls once more, with nothing in between. */
  private boolean again;
  /** The statements that take several lines: their first line can end when they have not. */
  private List<Evaluator.Span> spans = List.of();
  /** The enhanced for loops that go over something that no variable has. */
  private List<Evaluator.Each> loose = List.of();
  /** What the variable of each one of those has held since it started, by its line and the depth of its frame. */
  private final Map<List<Integer>, Set<Integer>> over = new HashMap<>();
  final ByteArrayOutputStream printed = new ByteArrayOutputStream();
  /** The objects whose monitor some thread had when they were last read, with the rest of what they said. */
  private final Map<Integer, Taken> taken = new HashMap<>();
  private record Taken(ObjectReference object, String text) {}
  /** The streams of java.io that have been seen: closing one writes what it held in the one it wraps, and lets it go. */
  private final Map<Integer, ObjectReference> streams = new HashMap<>();
  /** What a method of the JDK has just handed out, until the next step can ask it for its text. */
  private final Map<Integer, ObjectReference> handed = new LinkedHashMap<>();
  final List<StringBuilder> steps = new ArrayList<>();
  /** The line that each step ended; -1 for a step with a call open. */
  private final List<Integer> ended = new ArrayList<>();
  /** The switch expressions of the program, when its flow is recorded. */
  private List<int[]> values = List.of();
  /** The lines where a switch with patterns starts. */
  private Set<Integer> patterns = Set.of();
  /** The loops that never leave their line, when each of their turns is a step. */
  private Map<Integer, List<String>> loops = Map.of();
  /** Whether each step says which classes are initialized. */
  private boolean classes;
  /** Whether each object says the classes it is made of. */
  private boolean chains;
  /** What each class of the objects of the run has above it, when the program asks for types. */
  private boolean climbs;
  private final Map<String, Set<String>> above = new TreeMap<>();
  private static final Pattern SHOWN = Pattern.compile("\"type\":\"([^\"]+)\"");
  /** What the methods of the program answered since the last step, when it is recorded. */
  private List<String> told;
  /** Whether a throw is a step of its own, and exceptions say what they carry. */
  private boolean unwind;
  /** What the step about to be written says of an exception that has just been thrown. */
  private String thrown;
  /** An exception that no variable holds yet, and how many frames are left where something waits for it. */
  private ObjectReference flying;
  private int landing;
  /** The exceptions left on the way when another one was thrown: closing a resource throws them again, and a finally that throws loses them. */
  private final Map<ObjectReference, Integer> waiting = new LinkedHashMap<>();
  /** The lambdas of the program, when they are recorded, and the one that each class of objects came from. */
  private List<Bodies.Function> lambdas;
  private final Map<String, Bodies.Function> made = new HashMap<>();
  /** Whether each step says how the loggers are set. */
  private boolean loggers;
  /** Whether a collection says what it keeps inside. */
  private boolean inside;
  /** The folder of the program, when its files, its streams, its paths and its bundles are recorded. */
  private Path ground;
  /** For each step, twice the frames it left, and one more when it opened or closed one. */
  private final List<Integer> flat = new ArrayList<>();
  /** The line of each step, also when it left a call open. */
  private final List<Integer> ran = new ArrayList<>();
  private int now;
  private int count;

  /** The recording of one file, as one line of JSON. */
  static String trace(Path file, Set<String> more) throws Exception {
    if (Project.is(file)) return Project.trace(file);
    Runner.Compiled c = Runner.compile(file);
    Path ground = null;
    try {
      StringBuilder b = new StringBuilder("{\"file\":").append(Runner.quote(c.name())).append(",\"jdk\":").append(Runner.quote(Runtime.version().toString())).append(",\"source\":[");
      String[] lines = c.source().stripTrailing().split("\n", -1);
      for (int i = 0; i < lines.length; i++) b.append(i == 0 ? "" : ",").append(Runner.quote(lines[i]));
      b.append("],");
      if (!c.errors().isEmpty()) {
        b.append("\"kind\":\"compile-error\",\"errors\":[");
        for (int i = 0; i < c.errors().size(); i++) {
          Runner.Problem p = c.errors().get(i);
          b.append(i == 0 ? "" : ",").append("{\"code\":").append(Runner.quote(p.code())).append(",\"line\":").append(p.line()).append(",\"message\":").append(Runner.quote(p.message())).append('}');
        }
        return b.append(']').append(Declared.json(c, more)).append(Lineage.json(c, more, Map.of())).append(Bodies.json(c, more)).append(Pipes.json(c, more)).append('}').toString();
      }
      if (c.main() == null) return b.append("\"kind\":\"no-main\"}").toString();
      Tracer tracer = new Tracer();
      try (var walk = Files.walk(c.work())) {
        for (Path p : walk.filter(p -> p.toString().endsWith(".class")).toList()) {
          tracer.types.add(c.work().relativize(p).toString().replace('\\', '/').replaceFirst("\\.class$", "").replace('/', '.'));
          tracer.literals.addAll(literals(p));
        }
      }
      if (more.contains("flow")) tracer.values = Evaluator.values(c);
      if (more.contains("flow") || more.contains("tape")) tracer.loops = Evaluator.turns(c);
      tracer.loose = Evaluator.eaches(c);
      tracer.spans = Evaluator.spans(c);
      tracer.lates = Evaluator.lates(c);
      for (int i = 0; i < lines.length; i++) if (lines[i].matches(".*\\bcatch\\s*\\(.*")) tracer.catches.add(i + 1);
      if (more.contains("funnels") || more.contains("types")) tracer.patterns = Lineage.patterns(c);
      tracer.classes = more.contains("classes");
      tracer.chains = more.contains("chain");
      tracer.climbs = more.contains("tests");
      if (more.contains("told")) tracer.told = new ArrayList<>();
      tracer.unwind = more.contains("unwind");
      tracer.loggers = more.contains("loggers");
      tracer.inside = more.contains("inside");
      if (more.contains("io")) tracer.ground = ground = Runner.ground(file);
      if (more.contains("pipes")) {
        // The first run of each lambda, as with the ones below.
        tracer.patterns = new HashSet<>(tracer.patterns);
        for (int i = 1; i <= lines.length; i++) tracer.patterns.add(i);
      }
      if (more.contains("lambdas")) {
        tracer.lambdas = Bodies.functions(c);
        // The first time a lambda is evaluated the JDK prepares its class, with thousands of calls that are not the program's.
        tracer.patterns = new HashSet<>(tracer.patterns);
        for (Bodies.Function f : tracer.lambdas) tracer.patterns.add(f.line());
      }
      boolean whole = more.contains("threads") ? Weaver.run(tracer, file, c.work(), c.main()) : tracer.run(c.work(), c.main());
      if (more.contains("tape")) tracer.tape(Evaluator.evaluate(c, c.main(), tracer.output()));
      if (more.contains("pipes")) tracer.pipes(Pipes.run(c, c.main(), tracer.output()));
      b.append("\"kind\":\"runs\",\"truncated\":").append(!whole).append(",\"steps\":[");
      for (int i = 0; i < tracer.steps.size(); i++) b.append(i == 0 ? "" : ",").append(tracer.steps.get(i)).append('}');
      b.append(']');
      if (more.contains("flow")) b.append(",\"flow\":").append(Evaluator.flow(c));
      if (more.contains("zones")) b.append(",\"zones\":").append(tracer.zones());
      b.append(Declared.json(c, more)).append(Lineage.json(c, more, tracer.above)).append(Bodies.json(c, more)).append(Pipes.json(c, more));
      return b.append('}').toString();
    } finally {
      Runner.delete(c.work());
      if (ground != null) Runner.delete(ground);
    }
  }

  /** The String literals of a class file: what its constant pool keeps as CONSTANT_String. */
  static Set<String> literals(Path file) throws IOException {
    Set<String> found = new HashSet<>();
    try (DataInputStream in = new DataInputStream(new BufferedInputStream(Files.newInputStream(file)))) {
      in.skipBytes(8);
      int size = in.readUnsignedShort();
      String[] text = new String[size];
      List<Integer> strings = new ArrayList<>();
      for (int i = 1; i < size; i++) {
        int tag = in.readUnsignedByte();
        switch (tag) {
          case 1 -> text[i] = in.readUTF();
          case 3, 4, 9, 10, 11, 12, 17, 18 -> in.skipBytes(4);
          case 5, 6 -> {
            in.skipBytes(8);
            i++;
          }
          case 7, 16, 19, 20 -> in.skipBytes(2);
          case 8 -> strings.add(in.readUnsignedShort());
          case 15 -> in.skipBytes(3);
          default -> throw new IOException("constant pool tag " + tag + " in " + file);
        }
      }
      for (int index : strings) found.add(text[index]);
    }
    return found;
  }

  /** Gives each step the expressions its line evaluated: both runs ended their lines in the same order. */
  private void tape(List<Evaluator.Entry> entries) {
    Deque<Evaluator.Entry> left = new ArrayDeque<>(entries);
    for (int i = 0; i < steps.size(); i++) {
      List<String> own = new ArrayList<>();
      // A line evaluates each of its expressions once: the second time is another turn of a loop.
      Set<Integer> seen = new HashSet<>();
      while (!left.isEmpty() && left.peek().line() == ended.get(i) && seen.add(left.peek().root())) {
        String one = left.poll().json();
        // Here the loop of this line starts another turn, and that is the next step.
        if (one == null) break;
        own.add(one);
      }
      if (!own.isEmpty()) steps.get(i).append(",\"tape\":[").append(String.join(",", own)).append(']');
    }
    if (!left.isEmpty()) throw new IllegalStateException("no step for the expressions of line " + left.peek().line() + ": the order in which it ran does not say where they go, as with two loops in one line");
  }

  /** Gives each terminal operation what travelled through its pipeline. What ran inside it, line by line, is told there: only the step of the whole statement is left. */
  private void pipes(List<Pipes.Run> runs) {
    int from = 1;
    for (Pipes.Run run : runs) {
      while (from < steps.size() && (ran.get(from) < run.from() || ran.get(from) > run.to())) from++;
      if (from == steps.size()) throw new IllegalStateException("no step for the stream of line " + run.from() + ": what travels can be told for one stream in each line");
      // It lasts until another line of the same frame runs, or calls. What it hands its result to can be a method of the program: its lines are part of it.
      int depth = flat.get(from - 1) / 2, last = from;
      while (last + 1 < steps.size() && (runner(last + 1) != depth || (ran.get(last + 1) >= run.from() && ran.get(last + 1) <= run.to()))) last++;
      // The line of a statement with several is the one of its terminal operation, whichever the compiler gave to its last instruction.
      StringBuilder step = steps.get(last);
      step.replace(0, step.indexOf(","), "{\"line\":" + run.end());
      step.append(",\"pipe\":").append(run.json());
      for (int i = last - 1; i >= from; i--) {
        steps.remove(i);
        ended.remove(i);
        flat.remove(i);
        ran.remove(i);
      }
      from++;
    }
  }

  /** How many frames there were under the line of a step, with its own: the ones left when it calls, without the new one, and the ones before it returned. */
  private int runner(int step) {
    int frames = flat.get(step) / 2;
    return ended.get(step) < 0 ? frames - 1 : flat.get(step) % 2 == 1 ? frames + 1 : frames;
  }

  private static final Pattern ZONED = Pattern.compile("\\d{4}-[\\dT:.-]+(?:[+-][\\d:]+|Z)\\[([\\w/]+)]");
  private static final Pattern INSTANT = Pattern.compile("\\d{4}-\\d\\d-\\d\\dT[\\d:.]+Z(?!\\[)");

  /** For each zone the program used, its offset four days before the first instant of the recording and every change until four days after the last one. */
  private String zones() {
    String all = String.join("", steps);
    TreeSet<Instant> instants = new TreeSet<>();
    TreeSet<String> names = new TreeSet<>();
    for (Matcher m = ZONED.matcher(all); m.find(); ) {
      instants.add(ZonedDateTime.parse(m.group()).toInstant());
      names.add(m.group(1));
    }
    for (Matcher m = INSTANT.matcher(all); m.find(); ) instants.add(Instant.parse(m.group()));
    List<String> zones = new ArrayList<>();
    for (String name : names) {
      ZoneRules rules = ZoneId.of(name).getRules();
      Instant at = instants.first().minus(4, ChronoUnit.DAYS), last = instants.last().plus(4, ChronoUnit.DAYS);
      StringBuilder b = new StringBuilder(Runner.quote(name)).append(":[[").append(Runner.quote(at.toString())).append(',').append(Runner.quote(rules.getOffset(at).toString())).append(']');
      for (ZoneOffsetTransition t = rules.nextTransition(at); t != null && t.getInstant().isBefore(last); t = rules.nextTransition(t.getInstant())) {
        b.append(",[").append(Runner.quote(t.getInstant().toString())).append(',').append(Runner.quote(t.getOffsetAfter().toString())).append(']');
      }
      zones.add(b.append(']').toString());
    }
    return "{" + String.join(",", zones) + "}";
  }

  /** Runs the program, one step per line; false when it was stopped for being too long. */
  private boolean run(Path work, String main) throws Exception {
    LaunchingConnector connector = Bootstrap.virtualMachineManager().defaultConnector();
    Map<String, Connector.Argument> args = connector.defaultArguments();
    args.get("main").setValue(main);
    args.get("options").setValue("-Duser.language=en -Duser.country=US -Duser.timezone=UTC -Dstdout.encoding=UTF-8 -Dstderr.encoding=UTF-8 -cp \"" + work + (ground == null ? "" : java.io.File.pathSeparator + ground) + "\"");
    if (ground != null) args.get("home").setValue(there(work, ground).toString());
    VirtualMachine vm = connector.launch(args);
    Process process = vm.process();
    process.getOutputStream().close();
    Thread out = pump(process.getInputStream(), printed);
    pump(process.getErrorStream(), OutputStream.nullOutputStream());
    EventRequestManager requests = vm.eventRequestManager();
    ClassPrepareRequest prepare = requests.createClassPrepareRequest();
    prepare.addClassFilter(main);
    prepare.enable();
    // The debugger does not step into the initialization of a class that a static member starts, nor
    // into what runs inside it: every line of the classes stops the program by itself.
    if (classes || !loops.isEmpty()) {
      for (String type : types) {
        if (type.equals(main)) continue;
        ClassPrepareRequest other = requests.createClassPrepareRequest();
        other.addClassFilter(type);
        other.enable();
      }
    }
    List<MethodExitRequest> answers = new ArrayList<>();
    int pending = 0, depth = 0;
    boolean whole = true, stepping = false;
    // The line where each frame waits, by its depth, and the last place where the program stopped.
    Map<Integer, Integer> waiting = new HashMap<>();
    Location stopped = null;
    Set<Location> turns = new HashSet<>();
    try {
      loop:
      while (true) {
        EventSet set = vm.eventQueue().remove();
        boolean stepped = set.stream().anyMatch(e -> e instanceof StepEvent), turned = !stepping;
        for (Event event : set) {
          if (event instanceof ClassPrepareEvent e) {
            boolean first = e.referenceType().name().equals(main);
            for (Location at : first ? List.of(e.referenceType().methodsByName("main").get(0).location()) : classes ? e.referenceType().allLineLocations() : List.<Location>of()) requests.createBreakpointRequest(at).enable();
            for (Location at : Turns.of(e.referenceType(), loops)) if (turns.add(at)) requests.createBreakpointRequest(at).enable();
          } else if (event instanceof BreakpointEvent e && stepping && turns.contains(e.location())) {
            // Another turn of a loop that never leaves its line. The first one can start where the line does, and that place has its step.
            if (stepped || turned) continue;
            turned = true;
            int now = frames(e.thread()).size();
            if (now > depth) waiting.put(depth, pending);
            snapshot(e.thread(), now < depth ? waiting.getOrDefault(now, pending) : pending, now > depth, now < depth, null);
            depth = now;
            pending = line(e.location(), pending);
            stopped = e.location();
            if (count >= MAX_STEPS) {
              whole = false;
              vm.exit(0);
              break loop;
            }
          } else if (event instanceof BreakpointEvent e && stepping) {
            Location at = e.location();
            if (stepped || at.equals(stopped) || at.method().name().equals("$values")) continue;
            int now = frames(e.thread()).size();
            if (now > depth) waiting.put(depth, pending);
            // Back from a call: no step said that its last line ended, and the line that made it has.
            snapshot(e.thread(), now < depth ? waiting.getOrDefault(now, pending) : pending, now > depth, false, null);
            depth = now;
            pending = at.lineNumber();
            stopped = at;
            requests.deleteEventRequests(requests.stepRequests());
            step(requests, e.thread());
          } else if (event instanceof BreakpointEvent e && !stepping) {
            stepping = true;
            ThreadReference thread = e.thread();
            step(requests, thread);
            MethodExitRequest exit = requests.createMethodExitRequest();
            exit.addClassFilter(main);
            exit.addThreadFilter(thread);
            exit.enable();
            if (told != null || !lates.isEmpty()) {
              for (String type : types) {
                if (type.equals(main)) continue;
                MethodExitRequest other = requests.createMethodExitRequest();
                other.addClassFilter(type);
                other.addThreadFilter(thread);
                other.enable();
              }
            }
            // Reading and writing call the methods of String thousands of times, and hand none of what they answer to a line of the program.
            for (String type : ground == null ? RETURNS : List.<String>of()) {
              MethodExitRequest answer = requests.createMethodExitRequest();
              answer.addClassFilter(type);
              answer.addThreadFilter(thread);
              answer.enable();
              answers.add(answer);
            }
            ExceptionRequest thrown = requests.createExceptionRequest(null, unwind, true);
            thrown.enable();
            depth = frames(thread).size();
            snapshot(thread, 0, false, false, null);
            pending = e.location().lineNumber();
          } else if (event instanceof StepEvent e) {
            Location at = e.location();
            // $values is how the compiler collects the constants of an enum, and a bridge, how it joins an override with another return type: no line of the program.
            if (!types.contains(at.declaringType().name()) || at.method().name().equals("$values") || at.method().isBridge()) continue;
            int now = frames(e.thread()).size();
            if (now > depth) waiting.put(depth, pending);
            // At its first line, and not further than where the last one was: a method that has just started.
            again = now == depth && stopped != null && at.lineNumber() == at.method().location().lineNumber() && (!at.method().equals(stopped.method()) || at.codeIndex() <= stopped.codeIndex()) && !asked(e.thread());
            snapshot(e.thread(), pending, now > depth, now < depth, null);
            again = false;
            depth = now;
            stopped = at;
            pending = line(at, pending);
            // Inside the equals, hashCode and toString of a record the JDK does thousands of things with Strings, and hands none of them to a line of the program.
            boolean inside = at.declaringType() instanceof ClassType c && c.superclass() != null && c.superclass().name().equals("java.lang.Record") && Set.of("equals", "hashCode", "toString").contains(at.method().name());
            // So does the first run of a switch with patterns, which prepares how it will choose.
            inside |= patterns.contains(at.lineNumber());
            for (MethodExitRequest answer : answers) if (answer.isEnabled() == inside) answer.setEnabled(!inside);
            heard.clear();
            if (count >= MAX_STEPS) {
              whole = false;
              vm.exit(0);
              break loop;
            }
          } else if (event instanceof MethodExitEvent e) {
            if (!types.contains(e.method().declaringType().name())) {
              // A line that starts a big part of the JDK, such as the first message of a logger, does hundreds of thousands of things with Strings: it stops being listened to until it ends.
              if (heard.merge(e.request(), 1, Integer::sum) > most.getOrDefault(e.request(), LISTENED)) {
                e.request().disable();
                most.put(e.request(), AFTER);
              }
              returned(e);
            } else if (e.method().name().equals("main") && e.thread().frameCount() == 1) {
              // The main method is about to return: memory as its last line left it.
              snapshot(e.thread(), pending, false, false, null);
              requests.deleteEventRequests(requests.stepRequests());
              requests.deleteEventRequests(requests.methodExitRequests());
            } else if (!e.method().isConstructor() && !e.method().isBridge() && !e.method().returnTypeName().equals("void")) {
              settle(e);
              if (told != null) tell(e);
            }
          } else if (event instanceof ExceptionEvent e) {
            // What the JDK throws and catches by itself is not the program's.
            if (e.catchLocation() != null && !types.contains(e.catchLocation().declaringType().name())) continue;
            List<StackFrame> own = frames(e.thread());
            if (unwind) thrown(e, own);
            if (e.catchLocation() != null) {
              snapshot(e.thread(), own.get(own.size() - 1).location().lineNumber(), false, false, null);
              continue;
            }
            // Nothing catches it: the program ends here, on its line that was running, even when a method of the JDK throws.
            snapshot(e.thread(), own.get(own.size() - 1).location().lineNumber(), false, false, e.exception());
            requests.deleteEventRequests(requests.stepRequests());
            requests.deleteEventRequests(requests.methodExitRequests());
          } else if (event instanceof VMDeathEvent || event instanceof VMDisconnectEvent) {
            break loop;
          }
        }
        set.resume();
      }
    } catch (com.sun.jdi.VMDisconnectedException gone) {
      // The program ended while it was being read.
    }
    out.join(2000);
    return whole;
  }

  /** The debugging interface starts the program where the kit is: a java of its own goes first to the folder of the program. */
  private static Path there(Path work, Path ground) throws IOException {
    Path java = Files.createDirectories(work.resolve(".home/bin")).resolve("java");
    Files.writeString(java, "#!/bin/sh\ncd '" + ground + "' && exec '" + Path.of(System.getProperty("java.home"), "bin", "java") + "' \"$@\"\n");
    if (!java.toFile().setExecutable(true)) throw new IOException("cannot run " + java);
    return work.resolve(".home");
  }

  /** What an exception that has just been thrown has ahead: each frame, from the one that threw it, with its line and the line where something waits for it, or 0. */
  private void thrown(ExceptionEvent e, List<StackFrame> own) {
    Location caught = e.catchLocation();
    List<String> path = new ArrayList<>();
    if (flying != null && !flying.equals(e.exception())) waiting.put(flying, landing);
    waiting.remove(e.exception());
    landing = 0;
    for (int i = own.size() - 1; i >= 0 && landing == 0; i--) {
      Location at = own.get(i).location();
      if (caught != null && at.method().equals(caught.method())) landing = i + 1;
      path.add("[" + Runner.quote(named(at.method())) + "," + at.lineNumber() + "," + (landing > 0 ? caught.lineNumber() : 0) + "]");
    }
    flying = e.exception();
    thrown = String.join(",", path);
  }

  /** The name of a method as its frame shows it. */
  private static String named(Method method) {
    String owner = simple(method.declaringType().name());
    return method.isConstructor() ? "new " + owner : method.isStaticInitializer() ? "static " + owner : method.name().startsWith("lambda$") ? "lambda" : method.name();
  }

  /** Asks for one event per line of the program, going into the methods it calls. */
  private static void step(EventRequestManager requests, ThreadReference thread) {
    StepRequest step = requests.createStepRequest(thread, StepRequest.STEP_LINE, StepRequest.STEP_INTO);
    for (String filter : JDK) step.addClassExclusionFilter(filter);
    step.enable();
  }

  /** The line of a place. What happens to the value of a switch expression has no line of its own in the class file and shows up on its last case: it belongs to the line where the switch starts. */
  private int line(Location at, int ran) {
    int line = at.lineNumber();
    for (int[] v : values) if (line >= v[2] && line <= v[3] && ran >= v[1] && ran < v[2]) return v[0];
    return line;
  }

  static Thread pump(InputStream from, OutputStream to) {
    Thread thread = new Thread(() -> {
      try (from) {
        byte[] buffer = new byte[4096];
        for (int n; (n = from.read(buffer)) >= 0; ) {
          synchronized (to) {
            to.write(buffer, 0, n);
          }
        }
      } catch (Exception closed) {
        // The program ended.
      }
    });
    thread.setDaemon(true);
    thread.start();
    return thread;
  }

  /** What the program has printed so far: the pipe is read by another thread, so it gets a moment to catch up. */
  private String output() throws InterruptedException {
    int size = -1;
    for (int i = 0; i < 12; i++) {
      Thread.sleep(4);
      int now;
      synchronized (printed) {
        now = printed.size();
      }
      if (now == size && i > 1) break;
      size = now;
    }
    synchronized (printed) {
      return printed.toString(StandardCharsets.UTF_8).replace("\r\n", "\n");
    }
  }

  /** Whether the method that is running was called by a line of the program, and not by the JDK, which can call it many times in one line. */
  private boolean asked(ThreadReference thread) throws Exception {
    return thread.frameCount() < 2 || types.contains(thread.frame(1).location().declaringType().name());
  }

  /** The frames of the program itself, the oldest first. */
  List<StackFrame> frames(ThreadReference thread) throws Exception {
    List<StackFrame> own = new ArrayList<>();
    List<StackFrame> all = thread.frames();
    for (int i = all.size() - 1; i >= 0; i--) {
      Location at = all.get(i).location();
      if (types.contains(at.declaringType().name()) && !at.method().isBridge()) own.add(all.get(i));
    }
    return own;
  }

  /** What a method of the JDK hands to a line of the program. If the line stores it, the next step finds it in a variable; if not, this is the only moment to see it. */
  private void returned(MethodExitEvent e) {
    try {
      if (!(e.returnValue() instanceof ObjectReference object) || numbers.containsKey(object.uniqueID())) return;
      if (e.thread().frameCount() < 2 || !types.contains(e.thread().frame(1).location().declaringType().name())) return;
      Deque<ObjectReference> inside = new ArrayDeque<>();
      value(object, inside);
      int number = numbers.get(object.uniqueID());
      thread = null;
      object.disableCollection();
      handed.put(number, object);
      last.put(number, describe(object, number, inside) + ",\"unheld\":true");
    } catch (Exception unknown) {
      // Not recorded: the drawing shows what the variables reach.
    }
  }

  /** What a method of the program has just answered: the object it was asked to, its arguments, the value, and whether a method of the JDK had asked. */
  private void tell(MethodExitEvent e) throws Exception {
    StackFrame frame = e.thread().frame(0);
    List<String> with = new ArrayList<>();
    for (Value v : frame.getArgumentValues()) with.add(Runner.quote(brief(v)));
    boolean jdk = e.thread().frameCount() > 1 && !types.contains(e.thread().frame(1).location().declaringType().name());
    told.add("{\"on\":" + Runner.quote(frame.thisObject() == null ? "" : brief(frame.thisObject())) + ",\"in\":" + Runner.quote(simple(e.method().declaringType().name())) + ",\"method\":" + Runner.quote(lambdas == null ? e.method().name() : named(e.method())) + ",\"with\":[" + String.join(",", with) + "],\"value\":" + Runner.quote(brief(e.returnValue())) + ",\"jdk\":" + jdk + (lambdas == null ? "" : ",\"at\":" + e.method().location().lineNumber()) + "}");
  }

  /** A value in a few characters, without giving a number to an object that has none yet. */
  private String brief(Value value) {
    if (lambdas != null && value instanceof ObjectReference box && BOXES.contains(box.referenceType().name())) return box.getValue(box.referenceType().fieldByName("value")).toString();
    if (value instanceof StringReference s) return "\"" + s.value() + "\"";
    if (value instanceof ObjectReference o && !numbers.containsKey(o.uniqueID())) return simple(o.referenceType().name());
    return value(value, new ArrayDeque<>());
  }

  /** Calls a method in the program being recorded. No request is enabled while it runs: an event in the middle of the call would leave it waiting for good. */
  private Value call(ObjectReference target, ClassType type, Method method, List<Value> arguments) throws Exception {
    EventRequestManager requests = thread.virtualMachine().eventRequestManager();
    List<EventRequest> enabled = new ArrayList<>();
    for (List<? extends EventRequest> list : List.of(requests.stepRequests(), requests.methodExitRequests(), requests.exceptionRequests(), requests.breakpointRequests())) {
      for (EventRequest request : list) {
        if (!request.isEnabled()) continue;
        request.disable();
        enabled.add(request);
      }
    }
    try {
      return target != null ? target.invokeMethod(thread, method, arguments, ObjectReference.INVOKE_SINGLE_THREADED) : type.invokeMethod(thread, method, arguments, ClassType.INVOKE_SINGLE_THREADED);
    } finally {
      for (EventRequest request : enabled) request.enable();
    }
  }

  /** Whether a String is the object the pool keeps for its text. Asked only for the text of a literal of the program: asking puts the text in the pool, where a literal is anyway. */
  private boolean pooled(StringReference s, int number) {
    Boolean known = shared.get(number);
    if (known != null) return known;
    if (thread == null || !literals.contains(s.value())) return false;
    boolean is = false;
    try {
      StringReference copy = thread.virtualMachine().mirrorOf(s.value());
      Method intern = copy.referenceType().methodsByName("intern", "()Ljava/lang/String;").get(0);
      is = s.equals(call(copy, null, intern, List.of()));
    } catch (Exception unknown) {
      // Drawn as any other object.
    }
    shared.put(number, is);
    return is;
  }

  /** Whether a wrapper is the object valueOf hands out for its value: the ones autoboxing reuses. */
  private boolean cached(ObjectReference box, int number) {
    Boolean known = shared.get(number);
    if (known != null) return known;
    if (thread == null) return false;
    boolean is = false;
    try {
      ClassType type = (ClassType) box.referenceType();
      Field value = type.fieldByName("value");
      Method valueOf = type.methodsByName("valueOf", "(" + value.signature() + ")L" + type.name().replace('.', '/') + ";").get(0);
      is = box.equals(call(null, type, valueOf, List.of(box.getValue(value))));
    } catch (Exception unknown) {
      // Drawn as any other object.
    }
    shared.put(number, is);
    return is;
  }

  void snapshot(ThreadReference thread, int line, boolean call, boolean back, ObjectReference exception) throws Exception {
    // With several threads nothing is asked to the program: asking would let one of them go on.
    this.thread = weaver == null ? thread : null;

    Deque<ObjectReference> todo = new ArrayDeque<>();
    StringBuilder b = new StringBuilder("{\"line\":").append(line);
    now = line;
    List<String> records = loggers ? loggers(thread.virtualMachine(), todo) : List.of();
    count++;
    steps.add(b);
    ended.add(call ? -1 : line);
    flat.add((weaver == null ? frames(thread) : weaver.frames(new ArrayList<>())).size() * 2 + (call || back ? 1 : 0));
    ran.add(line);
    // At the moment it was handed out nothing could be asked to it; now it can.
    Set<Integer> given = new HashSet<>(handed.keySet());
    for (Map.Entry<Integer, ObjectReference> one : handed.entrySet()) {
      last.put(one.getKey(), describe(one.getValue(), one.getKey(), new ArrayDeque<>()) + ",\"unheld\":true");
      one.getValue().enableCollection();
    }
    handed.clear();
    if (call) b.append(",\"call\":true");
    b.append(",\"stack\":[");
    boolean firstFrame = true;
    Set<Integer> holding = new HashSet<>();
    Map<String, Integer> has = new HashMap<>();
    // Asked for here and not before: a question to the program makes the frames that were read useless.
    List<Integer> whose = new ArrayList<>();
    List<StackFrame> own = weaver == null ? frames(thread) : weaver.frames(whose);
    for (StackFrame frame : own) {
      Method method = frame.location().method();
      String owner = simple(method.declaringType().name());
      String name = named(method);
      b.append(firstFrame ? "" : ",").append("{\"method\":").append(Runner.quote(name)).append(",\"line\":").append(frame == own.get(own.size() - 1) ? line(frame.location(), line) : frame.location().lineNumber());
      if (weaver != null) b.append(",\"of\":").append(whose.get(own.indexOf(frame)));
      b.append(",\"vars\":[");
      firstFrame = false;
      boolean first = true;
      ObjectReference self = frame.thisObject();
      has.clear();
      if (self != null) {
        b.append("[\"this\",").append(Runner.quote(owner)).append(',').append(Runner.quote(value(self, todo))).append(']');
        has.put("this", numbers.get(self.uniqueID()));
        first = false;
      }
      List<LocalVariable> variables;
      try {
        variables = frame.visibleVariables();
      } catch (AbsentInformationException none) {
        variables = List.of();
      }
      for (LocalVariable variable : variables) {
        // The args of main are in every program and no model talks about them.
        if (method.name().equals("main") && variable.isArgument() && variable.typeName().equals("java.lang.String[]")) continue;
        b.append(first ? "" : ",").append('[').append(Runner.quote(variable.name())).append(',').append(Runner.quote(simple(variable.typeName()))).append(',').append(Runner.quote(value(frame.getValue(variable), todo))).append(']');
        if (frame.getValue(variable) instanceof ObjectReference o && numbers.containsKey(o.uniqueID())) {
          holding.add(numbers.get(o.uniqueID()));
          has.put(variable.name(), numbers.get(o.uniqueID()));
        }
        first = false;
      }
      b.append("]}");
    }
    b.append("],\"statics\":[");
    boolean first = true;
    VirtualMachine vm = thread.virtualMachine();
    List<ReferenceType> loaded = new ArrayList<>();
    for (String type : types) loaded.addAll(vm.classesByName(type));
    List<String> started = new ArrayList<>();
    for (ReferenceType type : loaded) {
      boolean starting = own.stream().anyMatch(f -> f.location().method().isStaticInitializer() && f.location().declaringType().equals(type));
      if (!type.isInitialized() && !starting) continue;
      if (!type.isInitialized() && !classes) {
        // Its fields are not told yet, but what they already have is not lost.
        for (Field field : type.fields()) if (field.isStatic() && type.getValue(field) instanceof ObjectReference o && numbers.containsKey(o.uniqueID())) todo.add(o);
        continue;
      }
      started.add("[" + Runner.quote(simple(type.name())) + ",\"" + (type.isInitialized() ? "ready" : "starting") + "\"]");
      for (Field field : type.fields()) {
        if (!field.isStatic() || field.isSynthetic() || field.name().startsWith("$")) continue;
        b.append(first ? "" : ",").append('[').append(Runner.quote(simple(type.name()))).append(',').append(Runner.quote(field.name())).append(',').append(Runner.quote(simple(field.typeName()))).append(',').append(Runner.quote(value(type.getValue(field), todo))).append(']');
        first = false;
      }
    }
    if (exception != null) value(exception, todo);
    // The object of a thread that has not ended is never garbage, whatever the variables say, and neither is the pool its threads work for.
    if (weaver != null) {
      for (Map.Entry<ObjectReference, Boolean> one : weaver.threads().entrySet()) {
        Integer known = numbers.get(one.getKey().uniqueID());
        if (known == null) continue;
        last.put(known, describe(one.getKey(), known, new ArrayDeque<>()));
        if (one.getValue()) todo.add(one.getKey());
      }
    }
    // Everything that can be reached from a variable, through any number of arrows.
    Set<Integer> reached = new HashSet<>();
    while (!todo.isEmpty()) {
      ObjectReference object = todo.poll();
      int number = numbers.get(object.uniqueID());
      if (reached.add(number)) last.put(number, describe(object, number, todo));
    }
    // An exception that no variable holds: the one that has just been thrown, or one on its way. It lands when a catch stores it, and it is lost when its frame ends in another way.
    if (flying != null) {
      Integer known = numbers.get(flying.uniqueID());
      if (thrown == null && ((known != null && reached.contains(known)) || own.size() < landing)) {
        flying = null;
        waiting.clear();
        before.remove(known);
      } else {
        value(flying, todo);
        waiting.values().removeIf(at -> own.size() < at);
        for (ObjectReference other : waiting.keySet()) value(other, todo);
        while (!todo.isEmpty()) {
          ObjectReference object = todo.poll();
          int number = numbers.get(object.uniqueID());
          if (reached.add(number)) last.put(number, describe(object, number, todo));
        }
      }
    }
    Map<Integer, Integer> held = held(weaver == null ? frames(thread) : own, reached);
    List<StackFrame> stack = weaver == null ? frames(thread) : own;
    // The statement that has just stopped has not ended: it has called a method, it is back from one, or it goes on in another line. What it has made or used can still be in its hands.
    boolean open = again || weaver == null && (call || back || exception == null && !stack.isEmpty() && goesOn(line, stack.get(stack.size() - 1).location().lineNumber()));
    List<Location> places = new ArrayList<>();
    for (StackFrame f : stack) places.add(f.location());
    List<Integer> sits = places.stream().map(Location::lineNumber).toList();
    // The line that this frame has just left: after a call, the one that made it, and not the last one of what it called.
    int from = back && !sits.isEmpty() && sits.size() <= sat.size() ? sat.get(sits.size() - 1) : line;
    // Back from a call with nothing else to do in the line that made it, or thrown out of it: that line has ended too.
    boolean landed = false;
    if (weaver == null && back && !again && !sits.isEmpty() && sits.size() <= sat.size()) {
      int was = sat.get(sits.size() - 1), is = sits.get(sits.size() - 1);
      if (was != is && !goesOn(was, is)) open = false;
      landed = !open && catches.contains(is);
    }
    sat = sits;
    int where = own.size() - (call || again ? 1 : 0);
    // Objects of the classes of the program that no variable ever held: created and dropped.
    Set<Integer> live = new HashSet<>(reached), fresh = new HashSet<>(given);
    for (ReferenceType type : loaded) {
      for (ObjectReference object : type.instances(0)) {
        Deque<ObjectReference> inside = new ArrayDeque<>();
        if (numbers.containsKey(object.uniqueID())) {
          // No variable holds it while its constructor returns, and that is when its last fields are written, with the objects they lead to.
          int known = numbers.get(object.uniqueID());
          if (!live.add(known)) continue;
          last.put(known, describe(object, known, inside));
          while (!inside.isEmpty()) {
            ObjectReference o = inside.poll();
            int number = numbers.get(o.uniqueID());
            if (!live.add(number)) continue;
            last.put(number, describe(o, number, inside));
            if (back && before.contains(known)) flight.put(number, own.size());
          }
          continue;
        }
        value(object, inside);
        while (!inside.isEmpty()) {
          ObjectReference o = inside.poll();
          int number = numbers.get(o.uniqueID());
          if (!live.add(number)) continue;
          last.put(number, describe(o, number, inside));
          fresh.add(number);
          // In the middle of a line it is not dropped yet: its constructor may be about to run.
          if (open) flight.putIfAbsent(number, where);
        }
      }
    }
    // A synchronized method can end, or a synchronized block, when no variable holds its object any more.
    taken.entrySet().removeIf(one -> {
      if (reached.contains(one.getKey())) return false;
      String owner = weaver.monitor(one.getValue().object());
      last.put(one.getKey(), one.getValue().text() + owner);
      return owner.isEmpty();
    });
    for (Map.Entry<Integer, ObjectReference> one : Map.copyOf(streams).entrySet()) {
      if (!reached.contains(one.getKey())) last.put(one.getKey(), describe(one.getValue(), one.getKey(), new ArrayDeque<>()));
    }
    // What a call has just returned, or received, is held by no variable until its line ends: it is
    // in flight, and it is gone only if the line ends without storing it. A call inside that line,
    // or the lines of what it calls, do not end it. What was in flight when a method ends can be
    // what it returns: it goes on in the line of the frame below. The same goes for a method that
    // has ended because the JDK has called it again.
    // A value that waits is lost when its method leaves the way to that return: by another one, by a jump or by an exception.
    if (weaver == null) {
      waits.removeIf(one -> {
        if (exception == null && places.size() >= one.depth() && one.has(places.get(one.depth() - 1))) return false;
        flight.keySet().removeAll(from(one.value()));
        return true;
      });
      int deep = places.size();
      Evaluator.Late late = call || exception != null || deep == 0 ? null : lates.stream().filter(l -> l.has(from)).min(Comparator.comparingInt(l -> l.to() - l.from())).orElse(null);
      int[] way = late == null ? null : way(places.get(deep - 1), late);
      if (way != null && waits.stream().noneMatch(one -> one.depth() == deep && one.from() == way[0])) {
        // What the lines of the frames below have in their hands is not of this return.
        flight.forEach((number, depth) -> {
          if (depth >= deep) fresh.add(number);
        });
        // Another return, in a try of the finally, takes the place of the one that was waiting.
        waits.removeIf(one -> {
          if (one.depth() != deep) return false;
          fresh.removeAll(one.value());
          flight.keySet().removeAll(from(one.value()));
          return true;
        });
        Method method = places.get(deep - 1).method();
        waits.push(new Wait(late, deep, steps.size() - 1, worth(late, method.returnTypeName(), fresh, reached), method, way[0], way[1]));
      }
    }
    if (open) {
      // One that a variable had, and that the same variable has let go, is lost right there with all it leads to: only a method that ends can still hand it out.
      Set<Integer> dropped = back || again ? Set.of() : from(hands.stream().filter(number -> !reached.contains(number)).toList());
      for (int number : before) if (!reached.contains(number) && !dropped.contains(number)) flight.put(number, where);
      for (int number : given) if (!reached.contains(number)) flight.putIfAbsent(number, where);
      if (back || again) flight.replaceAll((number, depth) -> Math.min(depth, where));
    } else if (!call) {
      flight.values().removeIf(depth -> depth >= where);
      // What a throw brought to a catch is in no variable yet.
      if (landed) for (int number : before) if (!reached.contains(number) && throwable(objects.get(number))) flight.put(number, where);
    }
    for (Wait one : waits) for (int number : from(one.value())) flight.put(number, one.depth() - 1);
    flight.keySet().removeAll(reached);
    before = reached;
    names = has;
    hands = holding;
    if (told != null) {
      b.append("],\"told\":[").append(String.join(",", told));
      told.clear();
    }
    if (classes) b.append("],\"classes\":[").append(String.join(",", started));
    if (loggers) b.append("],\"loggers\":[").append(String.join(",", records));
    b.append("],\"heap\":[");
    first = true;
    for (Map.Entry<Integer, String> entry : last.entrySet()) {
      int number = entry.getKey();
      b.append(first ? "" : ",").append('{').append(entry.getValue()).append(held.containsKey(number) ? ",\"held\":" + (held.get(number) == 0 ? "true" : "\"@" + held.get(number) + "\"") : reached.contains(number) ? "" : flight.containsKey(number) ? ",\"flight\":true" : ",\"gone\":true").append('}');
      first = false;
    }
    b.append("],\"out\":").append(Runner.quote(output()));
    if (weaver != null) b.append(weaver.json());
    if (ground != null) {
      String files = Wires.files(ground);
      b.append(",\"files\":").append(files);
      String locale = files.contains(".properties\"") ? Wires.fallback(thread.virtualMachine()) : null;
      if (locale != null) b.append(",\"locale\":").append(Runner.quote(locale));
    }
    if (flying != null) b.append(",\"flying\":").append(numbers.get(flying.uniqueID()));
    if (thrown != null) {
      b.append(",\"thrown\":[").append(thrown).append(']');
      thrown = null;
    }
    if (exception != null) {
      b.append(",\"exception\":{\"ref\":").append(numbers.get(exception.uniqueID())).append(",\"type\":").append(Runner.quote(exception.referenceType().name()));
      String text = message(exception);
      if (text != null) b.append(",\"message\":").append(Runner.quote(text));
      b.append('}');
    }
  }

  /** Where the value of a return that waits at this place was stored, to do first what its tries have left, and where it is loaded again and returned, or -1 when a finally never lets it get there. Null when none waits: an if in the line of the return that did not take it comes here from another place. */
  private static int[] way(Location at, Evaluator.Late late) {
    byte[] code = at.method().bytecodes();
    int[] found = null;
    for (int pc = 0, next; pc < at.codeIndex(); pc = next) {
      next = pc + Turns.size(code, pc);
      int variable = Turns.stored(code, pc);
      if (variable < 0 || !late.has(at.method().locationOfCodeIndex(pc).lineNumber())) continue;
      int end = -1;
      for (int i = next, then; end < 0 && i < code.length; i = then) {
        then = i + Turns.size(code, i);
        // 176 is areturn, which returns a reference.
        if (Turns.loaded(code, i) == variable && (code[then] & 0xff) == 176 && late.has(at.method().locationOfCodeIndex(i).lineNumber())) end = then;
      }
      if (end < 0 ? next == at.codeIndex() && late.ends(at.lineNumber()) : at.codeIndex() <= end) found = new int[] {pc, end};
    }
    return found;
  }

  /** The value that was waiting is returned: now it is known which one it was, and the steps where it waited say so. */
  private void settle(MethodExitEvent e) throws Exception {
    Wait one = waits.peek();
    if (one == null || !e.method().equals(one.method()) || e.location().codeIndex() != one.to() || frames(e.thread()).size() != one.depth()) return;
    waits.pop();
    Set<Integer> maybe = from(one.value()), is = e.returnValue() instanceof ObjectReference value ? reach(List.of(value)) : Set.of();
    flight.keySet().removeAll(maybe);
    for (int number : is) flight.put(number, one.depth() - 1);
    maybe.addAll(is);
    for (StringBuilder step : steps.subList(one.step(), steps.size())) for (int number : maybe) mark(step, number, is.contains(number));
  }

  /** Says in a step that an object that nothing reached was in use, or that it was lost. */
  private static void mark(StringBuilder step, int number, boolean used) {
    int at = step.indexOf("{\"id\":" + number + ",");
    if (at < 0) return;
    String was = used ? ",\"gone\":true}" : ",\"flight\":true}";
    int next = step.indexOf(",{\"id\":", at), said = step.indexOf(was, at);
    if (said >= 0 && (next < 0 || said < next)) step.replace(said, said + was.length(), used ? ",\"flight\":true}" : ",\"gone\":true}");
  }

  /** The objects that the value of a return can be. A variable, or a field of what it leads to, says which one; of anything else it can be what the line has made and, unless it is a new, what its variables lead to, when its class allows it. */
  private List<Integer> worth(Evaluator.Late late, String type, Set<Integer> made, Set<Integer> reached) {
    String text = late.text();
    if (text.matches("\\w+(\\.\\w+)*")) {
      String[] path = text.split("\\.");
      Integer number = names.get(path[0]);
      int next = 1;
      if (number == null && names.containsKey("this")) {
        number = names.get("this");
        next = 0;
      }
      for (; number != null && next < path.length; next++) {
        ObjectReference object = objects.get(number);
        Field field = object.referenceType().fieldByName(path[next]);
        number = field != null && object.getValue(field) instanceof ObjectReference o ? numbers.get(o.uniqueID()) : null;
      }
      if (number != null) return List.of(number);
    }
    Set<Integer> all = new HashSet<>(made);
    if (!text.startsWith("new ")) {
      List<Integer> named = new ArrayList<>();
      for (String word : text.split("\\W+")) if (names.containsKey(word)) named.add(names.get(word));
      all.addAll(from(named));
    }
    // One of the JDK can have any other inside; one of the program, a text or a number is only itself.
    boolean plain = types.contains(type) || type.startsWith("java.lang.") && !type.equals("java.lang.Object") && !type.equals("java.lang.Iterable") || type.startsWith("java.time.");
    return all.stream().filter(number -> !reached.contains(number) && (!plain || is(objects.get(number).referenceType(), type))).sorted().toList();
  }

  private static boolean is(ReferenceType type, String name) {
    if (type.name().equals(name)) return true;
    if (type instanceof InterfaceType i) return i.superinterfaces().stream().anyMatch(up -> is(up, name));
    return type instanceof ClassType c && (c.superclass() != null && is(c.superclass(), name) || c.interfaces().stream().anyMatch(up -> is(up, name)));
  }

  /** Some objects, with the ones they lead to. */
  private Set<Integer> from(List<Integer> some) { return reach(some.stream().map(objects::get).toList()); }

  private Set<Integer> reach(List<ObjectReference> some) {
    Set<Integer> all = new HashSet<>();
    for (ObjectReference object : some) if (numbers.containsKey(object.uniqueID())) all.add(numbers.get(object.uniqueID()));
    Set<Long> seen = new HashSet<>();
    Deque<ObjectReference> way = new ArrayDeque<>(some);
    while (!way.isEmpty() && seen.size() < WIDE) {
      ObjectReference object = way.poll();
      if (!seen.add(object.uniqueID())) continue;
      try {
        List<Field> own = types.contains(object.referenceType().name()) ? object.referenceType().allFields().stream().filter(f -> !f.isStatic()).toList() : List.of();
        for (Value value : own.isEmpty() ? contents(object) : new ArrayList<>(object.getValues(own).values())) {
          if (!(value instanceof ObjectReference next)) continue;
          if (numbers.containsKey(next.uniqueID())) all.add(numbers.get(next.uniqueID()));
          way.add(next);
        }
      } catch (ObjectCollectedException none) {
        // Nothing had it any more.
      }
    }
    return all;
  }

  private static boolean throwable(ObjectReference object) {
    for (ClassType t = object.referenceType() instanceof ClassType c ? c : null; t != null; t = t.superclass()) if (t.name().equals("java.lang.Throwable")) return true;
    return false;
  }

  /** Whether a statement that takes several lines goes on: the line that has just ended is one of its own, and so is the next one. */
  private boolean goesOn(int ended, int next) { return ended != next && spans.stream().anyMatch(s -> s.has(ended, next)); }

  // ---------------------------------------------------------------- what the objects of the JDK keep

  /** How many objects of the JDK are looked into in one step before giving up: the ones of a program that is drawn are a few. */
  private static final int WIDE = 20000;
  /** What never leads back to an object of the program, or leads to the whole JVM. */
  private static final Pattern SHUT = Pattern.compile("java\\.lang\\.(String|Class|ClassLoader|Module|ModuleLayer|ThreadGroup|invoke\\..*|ref\\..*|reflect\\..*)|java\\.(security|util\\.logging)\\..*|java\\.util\\.Locale|(sun|jdk|com\\.sun)\\..*");

  /**
   * The objects that no arrow of the drawing reaches and that something still has: an object of the
   * JDK that a variable leads to (a list, an Optional, a stream, a thread), through any number of
   * others of the JDK, or a for that goes over something that no variable has. Each one with the
   * number of the object that keeps it, or 0 when it is the for. They are reached, with what their
   * fields lead to.
   */
  private Map<Integer, Integer> held(List<StackFrame> own, Set<Integer> reached) throws Exception {
    Map<Integer, Integer> held = new HashMap<>();
    Set<Integer> over = over(own);
    Deque<Integer> roots = new ArrayDeque<>(new TreeSet<>(reached));
    Set<Long> seen = new HashSet<>();
    look(roots, seen, held, reached);
    for (int number : over) if (!reached.contains(number) && kept(number)) keep(number, 0, held, reached, roots);
    look(roots, seen, held, reached);
    return held;
  }

  /** Whether some object that the program can still reach has this one, as the JVM says it. */
  private boolean kept(int number) {
    try {
      return !objects.get(number).referringObjects(1).isEmpty();
    } catch (ObjectCollectedException none) {
      return false;
    }
  }

  private void look(Deque<Integer> roots, Set<Long> seen, Map<Integer, Integer> held, Set<Integer> reached) {
    while (!roots.isEmpty() && !reached.containsAll(last.keySet())) {
      int from = roots.poll();
      Deque<ObjectReference> way = new ArrayDeque<>(List.of(objects.get(from)));
      while (!way.isEmpty()) {
        ObjectReference object = way.poll();
        if (!seen.add(object.uniqueID())) continue;
        if (seen.size() > WIDE) throw new IllegalStateException("too many objects of the JDK to say who holds what");
        for (Value value : contents(object)) {
          if (!(value instanceof ObjectReference next)) continue;
          Integer known = numbers.get(next.uniqueID());
          if (known == null) way.add(next);
          else if (!reached.contains(known)) keep(known, from, held, reached, roots);
        }
      }
    }
  }

  /** Something still has this object: it is described again, with everything its fields lead to. */
  private void keep(int number, int by, Map<Integer, Integer> held, Set<Integer> reached, Deque<Integer> roots) {
    held.put(number, by);
    Deque<ObjectReference> todo = new ArrayDeque<>(List.of(objects.get(number)));
    while (!todo.isEmpty()) {
      ObjectReference object = todo.poll();
      int one = numbers.get(object.uniqueID());
      if (!reached.add(one)) continue;
      // No variable received it, and that is still so.
      boolean unheld = last.getOrDefault(one, "").endsWith(",\"unheld\":true");
      last.put(one, describe(object, one, todo) + (unheld ? ",\"unheld\":true" : ""));
      roots.add(one);
    }
  }

  /** The references an object of the JDK has. The ones of an object of the program are its arrows, and they have been followed. */
  private List<Value> contents(ObjectReference object) {
    String type = object.referenceType().name();
    if (object instanceof ArrayReference array) return array.length() == 0 || type.matches("[a-z]+\\[]") ? List.of() : array.getValues();
    if (types.contains(type) || BOXES.contains(type) || SHUT.matcher(type).matches()) return List.of();
    boolean runs = object instanceof ThreadReference;
    List<Field> fields = object.referenceType().allFields().stream().filter(f -> !f.isStatic() && f.signature().matches("[L\\[].*") && !f.declaringType().name().startsWith("java.lang.ref.") && (!runs || f.name().equals("holder"))).toList();
    Map<Field, Value> values = object.getValues(fields);
    List<Value> all = new ArrayList<>();
    for (Field f : fields) if (!type.equals("java.lang.Thread$FieldHolder") || f.name().equals("task")) all.add(values.get(f));
    return all;
  }

  /** What the variables of the loops that go over something with no name have held in this turn and in the ones before, and what their headers made. */
  private Set<Integer> over(List<StackFrame> own) throws Exception {
    Set<List<Integer>> open = new HashSet<>();
    Set<Integer> all = new HashSet<>();
    for (int depth = 0; depth < own.size(); depth++) {
      StackFrame frame = own.get(depth);
      int at = frame.location().lineNumber();
      for (Evaluator.Each loop : loose) {
        if (at < loop.line() || at > loop.end() || !frame.location().method().name().equals(loop.method())) continue;
        List<Integer> key = List.of(loop.line(), depth);
        open.add(key);
        Set<Integer> had = over.get(key);
        try {
          for (LocalVariable v : frame.visibleVariables()) {
            if (!v.name().equals(loop.variable())) continue;
            // What the header made is in the loop from its first turn, before the variable gets to it.
            if (had == null) over.put(key, had = new HashSet<>(flight.keySet().stream().filter(n -> flight.get(n) == own.size()).toList()));
            if (frame.getValue(v) instanceof ObjectReference o && numbers.containsKey(o.uniqueID())) had.add(numbers.get(o.uniqueID()));
          }
        } catch (AbsentInformationException none) {
          // A frame with no variables.
        }
        if (had != null) all.addAll(had);
      }
    }
    over.keySet().retainAll(open);
    return all;
  }

  /** Each logger that the program names, and the root one, whose name is empty: its own level, the one that counts, its parent, whether it uses the handlers of its parent, and its own handlers with their levels. */
  private List<String> loggers(VirtualMachine vm, Deque<ObjectReference> todo) throws Exception {
    Map<String, ObjectReference> named = new java.util.TreeMap<>();
    for (ReferenceType type : vm.classesByName("java.util.logging.Logger")) {
      for (ReferenceType t : withSubclasses(vm, type)) {
        for (ObjectReference logger : t.instances(0)) {
          String name = ask(logger, "getName");
          if (name != null && (name.isEmpty() || literals.contains(name))) named.put(name, logger);
        }
      }
    }
    List<String> all = new ArrayList<>();
    for (Map.Entry<String, ObjectReference> one : named.entrySet()) {
      ObjectReference logger = one.getValue();
      String own = level(logger), counts = own;
      for (ObjectReference up = logger; counts == null && up != null; counts = up == null ? null : level(up)) up = (ObjectReference) get(up, "getParent");
      ObjectReference parent = (ObjectReference) get(logger, "getParent");
      List<String> handlers = new ArrayList<>();
      if (get(logger, "getHandlers") instanceof ArrayReference list) {
        // A handler of the program is held by its logger, which is an object of the JDK.
        for (Value handler : list.getValues()) if (types.contains(((ObjectReference) handler).referenceType().name())) value(handler, todo);
        for (Value handler : list.getValues()) handlers.add("[" + Runner.quote(simple(((ObjectReference) handler).referenceType().name())) + "," + Runner.quote(String.valueOf(level((ObjectReference) handler))) + "]");
      }
      all.add("{\"name\":" + Runner.quote(one.getKey()) + ",\"level\":" + (own == null ? "null" : Runner.quote(own)) + ",\"counts\":" + Runner.quote(String.valueOf(counts)) + ",\"parent\":" + (parent == null ? "null" : Runner.quote(ask(parent, "getName"))) + ",\"up\":" + get(logger, "getUseParentHandlers") + ",\"handlers\":[" + String.join(",", handlers) + "]}");
    }
    return all;
  }

  private static List<ReferenceType> withSubclasses(VirtualMachine vm, ReferenceType type) {
    List<ReferenceType> all = new ArrayList<>(List.of(type));
    for (ReferenceType t : vm.allClasses()) if (t instanceof ClassType c && !t.equals(type) && t.name().startsWith("java.util.logging.") && type.equals(c.superclass())) all.add(t);
    return all;
  }

  private String level(ObjectReference of) throws Exception { return get(of, "getLevel") instanceof ObjectReference level ? ask(level, "getName") : null; }

  /** What a method with no arguments answers. */
  private Value get(ObjectReference object, String method) throws Exception {
    Method get = object.referenceType().methodsByName(method).stream().filter(m -> !m.isAbstract() && m.argumentTypeNames().isEmpty()).findFirst().orElseThrow();
    return call(object, null, get, List.of());
  }

  /** The object of a lambda: the interface it implements, its line and what it captured. The fields of its class have no names of the program: the compiler says which variable each one is. */
  private String lambda(ObjectReference object, int number, Deque<ObjectReference> todo) {
    ClassType type = (ClassType) object.referenceType();
    String of = simple(type.interfaces().get(0).name());
    List<Field> fields = type.fields().stream().filter(f -> !f.isStatic()).toList();
    boolean own = types.contains(type.name().replaceFirst("\\$\\$Lambda.*$", ""));
    // All the objects that one lambda gives are of one class: a loop makes several.
    Bodies.Function from = made.get(type.name());
    if (own && from == null) {
      List<Bodies.Function> like = lambdas.stream().filter(f -> f.target().equals(of) && f.captures().size() == fields.size()).toList();
      // Its body is a method of the program, and says its line. The object can be seen for the first time much later than where it was made, as when a list had it.
      Method body = body(type);
      int line = like.stream().mapToInt(Bodies.Function::line).filter(n -> body != null && n <= body.location().lineNumber()).max().orElse(now);
      List<Bodies.Function> here = like.stream().filter(f -> f.line() == line).toList();
      if (here.isEmpty()) here = like;
      from = written(body, line);
      if (!here.contains(from)) from = here.stream().filter(f -> !made.containsValue(f)).findFirst().orElse(here.isEmpty() ? null : here.get(0));
      if (from != null) made.put(type.name(), from);
    }
    StringBuilder b = new StringBuilder("\"id\":").append(number).append(",\"type\":").append(Runner.quote(of)).append(",\"lambda\":").append(from == null ? "{}" : "{\"line\":" + from.line() + ",\"text\":" + Runner.quote(from.text()) + "}").append(",\"fields\":[");
    for (int i = 0; i < fields.size(); i++) {
      Field f = fields.get(i);
      b.append(i == 0 ? "" : ",").append('[').append(Runner.quote(from == null ? f.name() : from.captures().get(i))).append(',').append(Runner.quote(simple(f.typeName()))).append(',').append(Runner.quote(value(object.getValue(f), todo))).append(']');
    }
    return b.append(']').toString();
  }

  /** Of several lambdas in one line, the one of a body: the compiler numbers the bodies in the order in which they are written. Null when it does not say, as with one inside another. */
  private Bodies.Function written(Method body, int line) {
    if (body == null) return null;
    List<Bodies.Function> all = lambdas.stream().filter(f -> f.line() == line && f.text().contains("->")).toList();
    if (all.stream().anyMatch(f -> f.text().indexOf("->") != f.text().lastIndexOf("->"))) return null;
    List<Method> bodies = body.declaringType().methods().stream().filter(m -> m.name().matches("lambda\\$.*\\$\\d+") && m.location() != null && m.location().lineNumber() == body.location().lineNumber())
        .sorted(Comparator.comparingInt((Method m) -> Integer.parseInt(m.name().substring(m.name().lastIndexOf('$') + 1)))).toList();
    return all.size() == bodies.size() ? all.get(bodies.indexOf(body)) : null;
  }

  /** The method with the body of a lambda, or null: a reference to a method has no body in the program. The class of the object names the method it calls. */
  private Method body(ClassType type) {
    Matcher name = Pattern.compile("lambda\\$[\\w$]+").matcher("");
    try (DataInputStream in = new DataInputStream(new ByteArrayInputStream(type.constantPool()))) {
      for (int i = 1, size = type.constantPoolCount(); i < size; i++) {
        int tag = in.readUnsignedByte();
        switch (tag) {
          case 1 -> {
            if (!name.reset(in.readUTF()).matches()) continue;
            for (String owner : types) for (ReferenceType one : type.virtualMachine().classesByName(owner)) for (Method m : one.methodsByName(name.group())) return m;
          }
          case 3, 4, 9, 10, 11, 12, 17, 18 -> in.skipBytes(4);
          case 5, 6 -> {
            in.skipBytes(8);
            i++;
          }
          case 7, 8, 16, 19, 20 -> in.skipBytes(2);
          case 15 -> in.skipBytes(3);
          default -> throw new IOException("constant pool tag " + tag);
        }
      }
    } catch (IOException | UnsupportedOperationException unknown) {
      // Then the line that has just run is what is left to go by.
    }
    return null;
  }

  /** What an exception carries: its message, its cause and the ones that were suppressed. */
  private String carries(ObjectReference exception, Deque<ObjectReference> todo) {
    StringBuilder b = new StringBuilder(",\"throwable\":true");
    String text = message(exception);
    if (text != null) b.append(",\"message\":").append(Runner.quote(text));
    if (exception.getValue(exception.referenceType().fieldByName("cause")) instanceof ObjectReference cause && !cause.equals(exception)) b.append(",\"cause\":").append(Runner.quote(value(cause, todo)));
    try {
      if (thread != null && get(exception, "getSuppressed") instanceof ArrayReference list && list.length() > 0) {
        List<String> all = new ArrayList<>();
        for (Value one : list.getValues()) all.add(Runner.quote(value(one, todo)));
        b.append(",\"suppressed\":[").append(String.join(",", all)).append(']');
      }
    } catch (Exception unknown) {
      // Drawn without them.
    }
    return b.toString();
  }

  /** The message of an exception, asked to the exception itself: some messages are written only when asked for. */
  private String message(ObjectReference exception) {
    if (weaver != null) return exception.getValue(exception.referenceType().fieldByName("detailMessage")) instanceof StringReference s && !Weaver.varies(s.value()) ? s.value() : null;
    return ask(exception, "getMessage");
  }

  /** What a method with no arguments that returns a String answers. */
  private String ask(ObjectReference object, String method) {
    if (thread == null) return null;
    try {
      Method get = object.referenceType().methodsByName(method, "()Ljava/lang/String;").stream().filter(m -> !m.isAbstract()).findFirst().orElseThrow();
      Value text = call(object, null, get, List.of());
      return text instanceof StringReference s ? s.value() : null;
    } catch (Exception unknown) {
      return null;
    }
  }

  /** A value as the drawing writes it: a primitive as it prints, null, or @ and the number of the object. */
  String value(Value value, Deque<ObjectReference> todo) {
    if (value == null) return "null";
    if (value instanceof CharValue c) return "'" + c.value() + "'";
    if (value instanceof PrimitiveValue) return value.toString();
    ObjectReference object = (ObjectReference) value;
    Integer number = numbers.get(object.uniqueID());
    if (number == null) {
      number = numbers.size() + 1;
      numbers.put(object.uniqueID(), number);
      objects.put(number, object);
    }
    todo.add(object);
    return "@" + number;
  }

  /** The types a class has above it, itself first: its superclasses and every interface; for an array, the arrays of what its elements are too. */
  private static Set<String> climb(Type type, Set<String> all) {
    if (type instanceof ArrayType a) {
      all.add(simple(a.name()));
      try {
        if (a.componentType() instanceof ReferenceType of) climb(of, new LinkedHashSet<>()).forEach(name -> all.add(name + "[]"));
      } catch (ClassNotLoadedException none) {
        // An array of a class that never had an object: its own type is what is known.
      }
      all.addAll(List.of("Object", "Cloneable", "Serializable"));
    } else if (type instanceof ClassType c && all.add(simple(c.name()))) {
      climb(c.superclass(), all);
      c.interfaces().forEach(i -> climb(i, all));
    } else if (type instanceof InterfaceType i && all.add(simple(i.name()))) {
      i.superinterfaces().forEach(up -> climb(up, all));
    }
    return all;
  }

  /** One object: a String with its text, an array with its items, or an object with its fields, the ones of its superclasses first. */
  private String describe(ObjectReference object, int number, Deque<ObjectReference> todo) {
    String text = described(object, number, todo);
    if (climbs) {
      // By the name the drawing gives it, which for a class of the JDK that is not public is another one.
      Matcher m = SHOWN.matcher(text);
      if (m.find()) above.computeIfAbsent(m.group(1), k -> climb(object.referenceType(), new LinkedHashSet<>()));
    }
    if (weaver == null) return text;
    String owner = weaver.monitor(object);
    if (owner.isEmpty()) taken.remove(number);
    else taken.put(number, new Taken(object, text));
    return text + owner;
  }

  private String described(ObjectReference object, int number, Deque<ObjectReference> todo) {
    String type = object.referenceType().name();
    StringBuilder b = new StringBuilder("\"id\":").append(number).append(",\"type\":").append(Runner.quote(simple(type)));
    if (lambdas != null && type.contains("$$Lambda")) return lambda(object, number, todo);
    boolean fails = unwind && object.referenceType().fieldByName("detailMessage") != null;
    if (object instanceof StringReference s) return b.append(",\"text\":").append(Runner.quote(s.value())).append(pooled(s, number) ? ",\"pool\":true" : "").toString();
    if (object instanceof ArrayReference array) {
      if (inside && !type.endsWith("[][]")) {
        List<String> all = new ArrayList<>();
        for (Value one : array.getValues()) all.add(element(one, todo));
        return b.append(",\"items\":[").append(String.join(",", all)).append(']').toString();
      }
      b.append(",\"items\":[");
      for (int i = 0; i < array.length(); i++) b.append(i == 0 ? "" : ",").append(Runner.quote(value(array.getValue(i), todo)));
      return b.append(']').toString();
    }
    boolean box = BOXES.contains(type);
    if (!box && !types.contains(type)) {
      if (ground != null) {
        String wire = Wires.describe(object, type, this, todo);
        if (wire != null && wire.contains("\"io\":") && streams.put(number, object) == null) object.disableCollection();
        if (wire != null) return "\"id\":" + number + "," + wire + ",\"opaque\":true";
      }
      if (type.equals("java.lang.StringBuilder") || (type.startsWith("java.time.") && object.referenceType().fieldByName("detailMessage") == null)) {
        // Its text says what it holds. A class that is not public goes by the name of the one it extends.
        String text = ask(object, "toString");
        ReferenceType known = object.referenceType();
        while (known instanceof ClassType c && !c.isPublic() && c.superclass() != null) known = c.superclass();
        StringBuilder said = new StringBuilder("\"id\":").append(number).append(",\"type\":").append(Runner.quote(simple(known.name())));
        return said.append(text == null ? "" : ",\"text\":" + Runner.quote(text)).append(",\"opaque\":true,\"said\":true").toString();
      }
      if (fails) return b.append(carries(object, todo)).append(",\"opaque\":true").toString();
      if (weaver != null) {
        String shared = weaver.shared(object, type, number, todo);
        if (shared != null) return "\"id\":" + number + "," + shared + ",\"opaque\":true";
      }
      if (inside) {
        String kept = kept(object, type, todo);
        if (kept != null) return "\"id\":" + number + ",\"type\":" + Runner.quote(known(object, type)) + ",\"opaque\":true,\"inside\":" + kept;
      }
      // A logger is known by its name.
      if (loggers && type.equals("java.util.logging.Logger")) return b.append(",\"text\":").append(Runner.quote(String.valueOf(ask(object, "getName")))).append(",\"opaque\":true").toString();
      if (loggers && type.equals("java.util.logging.LogRecord")) return b.append(",\"text\":").append(Runner.quote(String.valueOf(message(object)))).append(",\"opaque\":true").toString();
      // An object of the JDK: its class is enough, what it keeps inside is not the program's.
      Field message = object.referenceType().fieldByName("detailMessage");
      if (message != null && object.getValue(message) instanceof StringReference s && (weaver == null || !Weaver.varies(s.value()))) b.append(",\"text\":").append(Runner.quote(s.value()));
      return b.append(",\"opaque\":true").toString();
    }
    List<ReferenceType> chain = new ArrayList<>();
    for (ReferenceType t = object.referenceType(); t != null && !t.name().equals("java.lang.Object"); t = t instanceof ClassType c ? c.superclass() : null) {
      if (box || types.contains(t.name())) chain.add(0, t);
    }
    if (chains && !box) {
      List<String> names = new ArrayList<>();
      for (ReferenceType t = object.referenceType(); t != null; t = t instanceof ClassType c ? c.superclass() : null) names.add(0, Runner.quote(simple(t.name())));
      b.append(",\"chain\":[").append(String.join(",", names)).append(']');
    }
    String constant = constant(object);
    if (constant != null) b.append(",\"name\":").append(Runner.quote(constant));
    if (fails) b.append(carries(object, todo));
    b.append(",\"fields\":[");
    boolean first = true;
    for (ReferenceType t : chain) {
      for (Field field : t.fields()) {
        // The outer object and the captured variables are fields that the compiler adds.
        if (field.isStatic() || (field.isSynthetic() && !field.name().matches("(this|val)\\$.+"))) continue;
        if (box && !field.name().equals("value")) continue;
        b.append(first ? "" : ",").append('[').append(Runner.quote(field.name())).append(',').append(Runner.quote(simple(field.typeName()))).append(',').append(Runner.quote(value(object.getValue(field), todo)));
        if (t != object.referenceType()) b.append(',').append(Runner.quote(simple(t.name())));
        b.append(']');
        first = false;
      }
    }
    b.append(']');
    return box && cached(object, number) ? b.append(",\"cache\":true").toString() : b.toString();
  }

  // ---------------------------------------------------------------- what a collection keeps

  /** A class of the JDK that is not public goes by the name of what the program asked for. */
  private static String known(ObjectReference object, String type) {
    if (type.endsWith("Collectors$Partition")) return "Map";
    if (type.startsWith("java.util.stream.")) return type.contains("IntPipeline") ? "IntStream" : type.contains("LongPipeline") ? "LongStream" : type.contains("DoublePipeline") ? "DoubleStream" : "Stream";
    if (object.referenceType() instanceof ClassType c && c.isPublic() && !type.contains("$")) return simple(type);
    return type.contains("Deque") ? "Deque" : type.contains("Set") ? "Set" : type.contains("Map") ? "Map" : "List";
  }

  private static Value field(ObjectReference object, String name) {
    Field field = object.referenceType().fieldByName(name);
    return field == null ? null : object.getValue(field);
  }

  private static int number(ObjectReference object, String name) { return ((com.sun.jdi.IntegerValue) field(object, name)).value(); }

  /** An element as the drawing writes it in its box: a String or a wrapper with its text, an object of the program with its arrow, and another collection with what its toString answers. */
  String element(Value value, Deque<ObjectReference> todo) {
    if (value instanceof StringReference s) return Runner.quote("\"" + s.value() + "\"");
    if (value instanceof ObjectReference o && !(o instanceof ArrayReference)) {
      String type = o.referenceType().name();
      if (BOXES.contains(type)) return Runner.quote(o.getValue(o.referenceType().fieldByName("value")) instanceof CharValue c ? "'" + c.value() + "'" : o.getValue(o.referenceType().fieldByName("value")).toString());
      if (!types.contains(type)) return Runner.quote(String.valueOf(ask(o, "toString")));
    }
    return Runner.quote(value(value, todo));
  }

  String elements(ObjectReference array, int from, int size, Deque<ObjectReference> todo) {
    List<Value> all = array instanceof ArrayReference a && a.length() > 0 ? a.getValues() : List.of();
    List<String> texts = new ArrayList<>();
    for (int i = 0; i < size; i++) texts.add(element(all.get((from + i) % all.size()), todo));
    return "[" + String.join(",", texts) + "]";
  }

  /** What a collection of the JDK keeps, as JSON, or null when it is not one of the known ones. */
  private String kept(ObjectReference object, String type, Deque<ObjectReference> todo) {
    switch (type.replaceFirst("^java\\.util\\.", "")) {
      case "ArrayList" -> {
        ArrayReference cells = (ArrayReference) field(object, "elementData");
        int size = number(object, "size");
        return "{\"kind\":\"array\",\"size\":" + size + ",\"room\":" + cells.length() + ",\"changes\":" + number(object, "modCount") + ",\"cells\":" + elements(cells, 0, size, todo) + "}";
      }
      case "ImmutableCollections$ListN" -> {
        ArrayReference cells = (ArrayReference) field(object, "elements");
        return "{\"kind\":\"fixed\",\"cells\":" + elements(cells, 0, cells.length(), todo) + "}";
      }
      case "ImmutableCollections$List12" -> {
        Value second = field(object, "e1");
        // With only one element, the other field holds a mark of its own.
        boolean two = second instanceof ObjectReference o && !o.referenceType().name().equals("java.lang.Object");
        return "{\"kind\":\"fixed\",\"cells\":[" + element(field(object, "e0"), todo) + (two ? "," + element(second, todo) : "") + "]}";
      }
      case "Arrays$ArrayList" -> {
        ArrayReference of = (ArrayReference) field(object, "a");
        return "{\"kind\":\"view\",\"by\":\"asList\",\"of\":" + Runner.quote(value(of, todo)) + ",\"from\":0,\"size\":" + of.length() + "}";
      }
      case "ArrayList$SubList" -> {
        return "{\"kind\":\"view\",\"by\":\"subList\",\"of\":" + Runner.quote(value(field(object, "root"), todo)) + ",\"from\":" + number(object, "offset") + ",\"size\":" + number(object, "size") + ",\"changes\":" + number(object, "modCount") + "}";
      }
      case "Collections$UnmodifiableRandomAccessList", "Collections$UnmodifiableList" -> {
        return "{\"kind\":\"view\",\"by\":\"unmodifiable\",\"of\":" + Runner.quote(value(field(object, "list"), todo)) + "}";
      }
      case "ReverseOrderListView$Rand", "ReverseOrderListView", "ReverseOrderDequeView" -> {
        return "{\"kind\":\"view\",\"by\":\"reversed\",\"of\":" + Runner.quote(value(field(object, "base"), todo)) + "}";
      }
      case "HashMap", "LinkedHashMap" -> { return buckets(object, false, todo); }
      case "HashSet", "LinkedHashSet" -> { return buckets((ObjectReference) field(object, "map"), true, todo); }
      case "stream.Collectors$Partition" -> {
        return "{\"kind\":\"pairs\",\"rows\":[[\"false\"," + element(field(object, "forFalse"), todo) + "],[\"true\"," + element(field(object, "forTrue"), todo) + "]]}";
      }
      case "TreeMap" -> { return tree(object, false, todo); }
      case "TreeSet" -> { return tree((ObjectReference) field(object, "m"), true, todo); }
      case "ArrayDeque" -> {
        ArrayReference cells = (ArrayReference) field(object, "elements");
        int head = number(object, "head"), size = Math.floorMod(number(object, "tail") - head, cells.length());
        return "{\"kind\":\"ends\",\"cells\":" + elements(cells, head, size, todo) + "}";
      }
      case "Optional", "OptionalInt", "OptionalLong", "OptionalDouble" -> {
        Value value = field(object, "value");
        boolean full = type.equals("java.util.Optional") ? value != null : field(object, "isPresent").toString().equals("true");
        return "{\"kind\":\"optional\",\"value\":" + (full ? element(value, todo) : "null") + "}";
      }
      default -> {
        if (type.startsWith("java.util.stream.") && object.referenceType().fieldByName("linkedOrConsumed") != null) return "{\"kind\":\"stream\",\"used\":" + field(object, "linkedOrConsumed") + "}";
        return null;
      }
    }
  }

  /** The buckets of a HashMap that hold something: the number of each one, and its entries with the hash that sent them there. The keys of a LinkedHashMap, besides, in the order it keeps. */
  private String buckets(ObjectReference map, boolean set, Deque<ObjectReference> todo) {
    ArrayReference table = (ArrayReference) field(map, "table");
    List<String> rows = new ArrayList<>();
    for (int i = 0; table != null && i < table.length(); i++) {
      List<String> entries = new ArrayList<>();
      for (ObjectReference node = (ObjectReference) table.getValue(i); node != null; node = (ObjectReference) field(node, "next")) {
        entries.add("[" + element(field(node, "key"), todo) + (set ? ",null" : "," + element(field(node, "value"), todo)) + "," + field(node, "hash") + "]");
      }
      if (!entries.isEmpty()) rows.add("[" + i + ",[" + String.join(",", entries) + "]]");
    }
    List<String> order = new ArrayList<>();
    boolean linked = map.referenceType().name().equals("java.util.LinkedHashMap");
    if (linked) for (ObjectReference node = (ObjectReference) field(map, "head"); node != null; node = (ObjectReference) field(node, "after")) order.add(element(field(node, "key"), todo));
    return "{\"kind\":\"buckets\",\"set\":" + set + ",\"size\":" + number(map, "size") + ",\"room\":" + (table == null ? 0 : table.length()) + ",\"limit\":" + number(map, "threshold") + ",\"rows\":[" + String.join(",", rows) + "]" + (linked ? ",\"order\":[" + String.join(",", order) + "]" : "") + "}";
  }

  /** The nodes of a TreeMap, each one with its key, its value and the ones at its left and at its right. */
  private String tree(ObjectReference map, boolean set, Deque<ObjectReference> todo) {
    return "{\"kind\":\"tree\",\"set\":" + set + ",\"size\":" + number(map, "size") + ",\"root\":" + node((ObjectReference) field(map, "root"), set, todo) + "}";
  }

  private String node(ObjectReference node, boolean set, Deque<ObjectReference> todo) {
    if (node == null) return "null";
    return "[" + element(field(node, "key"), todo) + "," + (set ? "null" : element(field(node, "value"), todo)) + "," + node((ObjectReference) field(node, "left"), set, todo) + "," + node((ObjectReference) field(node, "right"), set, todo) + "]";
  }

  /** The name of the constant of an enum that an object is, or null. */
  private static String constant(ObjectReference object) {
    for (Field field : object.referenceType().allFields()) {
      if (field.declaringType().name().equals("java.lang.Enum") && field.name().equals("name")) return object.getValue(field) instanceof StringReference s ? s.value() : null;
    }
    return null;
  }

  /** A type name as the code writes it: no package, a dot for a nested class, and a local class by its name alone. */
  static String simple(String name) {
    return name.replaceAll("\\b(?:[a-z_]\\w*\\.)+", "").replaceAll("[\\w$]*\\$\\d+(?=[A-Za-z_])", "").replace('$', '.');
  }
}

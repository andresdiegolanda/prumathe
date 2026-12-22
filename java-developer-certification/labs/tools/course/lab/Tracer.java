package course.lab;

import com.sun.jdi.AbsentInformationException;
import com.sun.jdi.ArrayReference;
import com.sun.jdi.Bootstrap;
import com.sun.jdi.CharValue;
import com.sun.jdi.ClassType;
import com.sun.jdi.Field;
import com.sun.jdi.LocalVariable;
import com.sun.jdi.Location;
import com.sun.jdi.Method;
import com.sun.jdi.ObjectReference;
import com.sun.jdi.PrimitiveValue;
import com.sun.jdi.ReferenceType;
import com.sun.jdi.StackFrame;
import com.sun.jdi.StringReference;
import com.sun.jdi.ThreadReference;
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
import java.util.Deque;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeSet;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Runs one source file under the debugging interface of the JDK (JDI) and records, line by line,
 * what memory holds: the frames with their variables, the static fields of its classes, the
 * objects that can be reached, the ones that no longer can, and what the program has printed.
 *
 * <p>A step says which line has just run and shows memory right after it. A line that calls a
 * method of the program gives a step when the call opens its frame and another when the line ends.
 * The first step is the program about to run its first line. Objects get small numbers in the
 * order they are first seen, so that two recordings of the same program are the same text.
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
 * (members, records, calls and access) and from {@link Lineage} (types, sends, overrides, tests,
 * funnels and generics), and is there even when the program does not compile.
 *
 * <p>An object of an inner class keeps the object it was created from in a field that the compiler
 * adds, and an object of a local class the variables it captured: those are recorded as fields.
 */
final class Tracer {
  /** A recording stops here: a model shows a few lines, never a long run. */
  static final int MAX_STEPS = 300;

  /** What a recording can bring besides memory. */
  static final Set<String> MORE = Set.of("tape", "flow", "zones", "classes", "chain", "told", "members", "records", "calls", "access", "types", "sends", "overrides", "tests", "funnels", "generics");

  private static final List<String> JDK = List.of("java.*", "javax.*", "jdk.*", "sun.*", "com.sun.*");
  private static final Set<String> BOXES = Set.of("java.lang.Integer", "java.lang.Long", "java.lang.Short", "java.lang.Byte", "java.lang.Character", "java.lang.Boolean", "java.lang.Double", "java.lang.Float");
  /** The classes of the JDK whose methods answer with another object instead of changing theirs. */
  private static final List<String> RETURNS = List.of("java.lang.String", "java.time.*");

  private final Set<String> types = new TreeSet<>();
  private final Set<String> literals = new HashSet<>();
  private final Map<Integer, Boolean> shared = new HashMap<>();
  private ThreadReference thread;
  private final Map<Long, Integer> numbers = new LinkedHashMap<>();
  private final Map<Integer, String> last = new LinkedHashMap<>();
  private Set<Integer> before = new HashSet<>();
  private final Set<Integer> flight = new HashSet<>();
  private final ByteArrayOutputStream printed = new ByteArrayOutputStream();
  /** What a method of the JDK has just handed out, until the next step can ask it for its text. */
  private final Map<Integer, ObjectReference> handed = new LinkedHashMap<>();
  private final List<StringBuilder> steps = new ArrayList<>();
  /** The line that each step ended; -1 for a step with a call open. */
  private final List<Integer> ended = new ArrayList<>();
  /** The switch expressions of the program, when its flow is recorded. */
  private List<int[]> values = List.of();
  /** The lines where a switch with patterns starts. */
  private Set<Integer> patterns = Set.of();
  /** Whether each step says which classes are initialized. */
  private boolean classes;
  /** Whether each object says the classes it is made of. */
  private boolean chains;
  /** What the methods of the program answered since the last step, when it is recorded. */
  private List<String> told;
  private int count;

  /** The recording of one file, as one line of JSON. */
  static String trace(Path file, Set<String> more) throws Exception {
    Runner.Compiled c = Runner.compile(file);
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
        return b.append(']').append(Declared.json(c, more)).append(Lineage.json(c, more)).append('}').toString();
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
      if (more.contains("funnels") || more.contains("types")) tracer.patterns = Lineage.patterns(c);
      tracer.classes = more.contains("classes");
      tracer.chains = more.contains("chain");
      if (more.contains("told")) tracer.told = new ArrayList<>();
      boolean whole = tracer.run(c.work(), c.main());
      if (more.contains("tape")) tracer.tape(Evaluator.evaluate(c, c.main(), tracer.output()));
      b.append("\"kind\":\"runs\",\"truncated\":").append(!whole).append(",\"steps\":[");
      for (int i = 0; i < tracer.steps.size(); i++) b.append(i == 0 ? "" : ",").append(tracer.steps.get(i)).append('}');
      b.append(']');
      if (more.contains("flow")) b.append(",\"flow\":").append(Evaluator.flow(c));
      if (more.contains("zones")) b.append(",\"zones\":").append(tracer.zones());
      b.append(Declared.json(c, more)).append(Lineage.json(c, more));
      return b.append('}').toString();
    } finally {
      Runner.delete(c.work());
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
      while (!left.isEmpty() && left.peek().line() == ended.get(i) && seen.add(left.peek().root())) own.add(left.poll().json());
      if (!own.isEmpty()) steps.get(i).append(",\"tape\":[").append(String.join(",", own)).append(']');
    }
    if (!left.isEmpty()) throw new IllegalStateException("no step for the expressions of line " + left.peek().line());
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
    args.get("options").setValue("-Duser.language=en -Duser.country=US -Duser.timezone=UTC -Dstdout.encoding=UTF-8 -Dstderr.encoding=UTF-8 -cp \"" + work + "\"");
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
    if (classes) {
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
    try {
      loop:
      while (true) {
        EventSet set = vm.eventQueue().remove();
        boolean stepped = set.stream().anyMatch(e -> e instanceof StepEvent);
        for (Event event : set) {
          if (event instanceof ClassPrepareEvent e) {
            boolean first = e.referenceType().name().equals(main);
            for (Location at : first ? List.of(e.referenceType().methodsByName("main").get(0).location()) : e.referenceType().allLineLocations()) requests.createBreakpointRequest(at).enable();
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
            if (told != null) {
              for (String type : types) {
                if (type.equals(main)) continue;
                MethodExitRequest other = requests.createMethodExitRequest();
                other.addClassFilter(type);
                other.addThreadFilter(thread);
                other.enable();
              }
            }
            for (String type : RETURNS) {
              MethodExitRequest answer = requests.createMethodExitRequest();
              answer.addClassFilter(type);
              answer.addThreadFilter(thread);
              answer.enable();
              answers.add(answer);
            }
            ExceptionRequest thrown = requests.createExceptionRequest(null, false, true);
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
            snapshot(e.thread(), pending, now > depth, now < depth, null);
            depth = now;
            stopped = at;
            pending = line(at, pending);
            // Inside the equals, hashCode and toString of a record the JDK does thousands of things with Strings, and hands none of them to a line of the program.
            boolean inside = at.declaringType() instanceof ClassType c && c.superclass() != null && c.superclass().name().equals("java.lang.Record") && Set.of("equals", "hashCode", "toString").contains(at.method().name());
            // So does the first run of a switch with patterns, which prepares how it will choose.
            inside |= patterns.contains(at.lineNumber());
            for (MethodExitRequest answer : answers) if (answer.isEnabled() == inside) answer.setEnabled(!inside);
            if (count >= MAX_STEPS) {
              whole = false;
              vm.exit(0);
              break loop;
            }
          } else if (event instanceof MethodExitEvent e) {
            if (!types.contains(e.method().declaringType().name())) {
              returned(e);
            } else if (e.method().name().equals("main") && e.thread().frameCount() == 1) {
              // The main method is about to return: memory as its last line left it.
              snapshot(e.thread(), pending, false, false, null);
              requests.deleteEventRequests(requests.stepRequests());
              requests.deleteEventRequests(requests.methodExitRequests());
            } else if (told != null && !e.method().isConstructor() && !e.method().isBridge() && !e.method().returnTypeName().equals("void")) {
              tell(e);
            }
          } else if (event instanceof ExceptionEvent e) {
            // Nothing catches it: the program ends here, on its line that was running, even when a method of the JDK throws.
            List<StackFrame> own = frames(e.thread());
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

  private static Thread pump(InputStream from, OutputStream to) {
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

  /** The frames of the program itself, the oldest first. */
  private List<StackFrame> frames(ThreadReference thread) throws Exception {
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
    told.add("{\"on\":" + Runner.quote(frame.thisObject() == null ? "" : brief(frame.thisObject())) + ",\"in\":" + Runner.quote(simple(e.method().declaringType().name())) + ",\"method\":" + Runner.quote(e.method().name()) + ",\"with\":[" + String.join(",", with) + "],\"value\":" + Runner.quote(brief(e.returnValue())) + ",\"jdk\":" + jdk + "}");
  }

  /** A value in a few characters, without giving a number to an object that has none yet. */
  private String brief(Value value) {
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

  private void snapshot(ThreadReference thread, int line, boolean call, boolean back, ObjectReference exception) throws Exception {
    this.thread = thread;
    Deque<ObjectReference> todo = new ArrayDeque<>();
    StringBuilder b = new StringBuilder("{\"line\":").append(line);
    count++;
    steps.add(b);
    ended.add(call ? -1 : line);
    // At the moment it was handed out nothing could be asked to it; now it can.
    for (Map.Entry<Integer, ObjectReference> one : handed.entrySet()) {
      last.put(one.getKey(), describe(one.getValue(), one.getKey(), new ArrayDeque<>()) + ",\"unheld\":true");
      one.getValue().enableCollection();
    }
    handed.clear();
    if (call) b.append(",\"call\":true");
    b.append(",\"stack\":[");
    boolean firstFrame = true;
    List<StackFrame> own = frames(thread);
    for (StackFrame frame : own) {
      Method method = frame.location().method();
      String owner = simple(method.declaringType().name());
      String name = method.isConstructor() ? "new " + owner : method.isStaticInitializer() ? "static " + owner : method.name().startsWith("lambda$") ? "lambda" : method.name();
      b.append(firstFrame ? "" : ",").append("{\"method\":").append(Runner.quote(name)).append(",\"line\":").append(frame == own.get(own.size() - 1) ? line(frame.location(), line) : frame.location().lineNumber()).append(",\"vars\":[");
      firstFrame = false;
      boolean first = true;
      ObjectReference self = frame.thisObject();
      if (self != null) {
        b.append("[\"this\",").append(Runner.quote(owner)).append(',').append(Runner.quote(value(self, todo))).append(']');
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
      boolean starting = classes && own.stream().anyMatch(f -> f.location().method().isStaticInitializer() && f.location().declaringType().equals(type));
      if (!type.isInitialized() && !starting) continue;
      started.add("[" + Runner.quote(simple(type.name())) + ",\"" + (type.isInitialized() ? "ready" : "starting") + "\"]");
      for (Field field : type.fields()) {
        if (!field.isStatic() || field.isSynthetic() || field.name().startsWith("$")) continue;
        b.append(first ? "" : ",").append('[').append(Runner.quote(simple(type.name()))).append(',').append(Runner.quote(field.name())).append(',').append(Runner.quote(simple(field.typeName()))).append(',').append(Runner.quote(value(type.getValue(field), todo))).append(']');
        first = false;
      }
    }
    if (exception != null) value(exception, todo);
    // Everything that can be reached from a variable, through any number of arrows.
    Set<Integer> reached = new HashSet<>();
    while (!todo.isEmpty()) {
      ObjectReference object = todo.poll();
      int number = numbers.get(object.uniqueID());
      if (reached.add(number)) last.put(number, describe(object, number, todo));
    }
    // Objects of the classes of the program that no variable ever held: created and dropped.
    Set<Integer> live = new HashSet<>(reached);
    for (ReferenceType type : loaded) {
      for (ObjectReference object : type.instances(0)) {
        if (numbers.containsKey(object.uniqueID())) {
          // No variable holds it while its constructor returns, and that is when its last fields are written.
          int known = numbers.get(object.uniqueID());
          if (chains && !reached.contains(known)) last.put(known, describe(object, known, new ArrayDeque<>()));
          continue;
        }
        Deque<ObjectReference> inside = new ArrayDeque<>();
        value(object, inside);
        while (!inside.isEmpty()) {
          ObjectReference o = inside.poll();
          int number = numbers.get(o.uniqueID());
          if (live.add(number)) last.put(number, describe(o, number, inside));
        }
        // In the middle of a line it is not dropped yet: its constructor may be about to run.
        if (classes && back) flight.add(numbers.get(object.uniqueID()));
      }
    }
    // What a call has just returned is held by no variable until its line ends: it is in flight,
    // and it is gone only if the line ends without storing it.
    if (back) {
      for (int number : before) if (!reached.contains(number)) flight.add(number);
    } else {
      flight.clear();
    }
    flight.removeAll(reached);
    before = reached;
    if (told != null) {
      b.append("],\"told\":[").append(String.join(",", told));
      told.clear();
    }
    if (classes) b.append("],\"classes\":[").append(String.join(",", started));
    b.append("],\"heap\":[");
    first = true;
    for (Map.Entry<Integer, String> entry : last.entrySet()) {
      int number = entry.getKey();
      b.append(first ? "" : ",").append('{').append(entry.getValue()).append(reached.contains(number) ? "" : flight.contains(number) ? ",\"flight\":true" : ",\"gone\":true").append('}');
      first = false;
    }
    b.append("],\"out\":").append(Runner.quote(output()));
    if (exception != null) {
      b.append(",\"exception\":{\"ref\":").append(numbers.get(exception.uniqueID())).append(",\"type\":").append(Runner.quote(exception.referenceType().name()));
      String text = message(exception);
      if (text != null) b.append(",\"message\":").append(Runner.quote(text));
      b.append('}');
    }
  }

  /** The message of an exception, asked to the exception itself: some messages are written only when asked for. */
  private String message(ObjectReference exception) {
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
  private String value(Value value, Deque<ObjectReference> todo) {
    if (value == null) return "null";
    if (value instanceof CharValue c) return "'" + c.value() + "'";
    if (value instanceof PrimitiveValue) return value.toString();
    ObjectReference object = (ObjectReference) value;
    Integer number = numbers.get(object.uniqueID());
    if (number == null) {
      number = numbers.size() + 1;
      numbers.put(object.uniqueID(), number);
    }
    todo.add(object);
    return "@" + number;
  }

  /** One object: a String with its text, an array with its items, or an object with its fields, the ones of its superclasses first. */
  private String describe(ObjectReference object, int number, Deque<ObjectReference> todo) {
    String type = object.referenceType().name();
    StringBuilder b = new StringBuilder("\"id\":").append(number).append(",\"type\":").append(Runner.quote(simple(type)));
    if (object instanceof StringReference s) return b.append(",\"text\":").append(Runner.quote(s.value())).append(pooled(s, number) ? ",\"pool\":true" : "").toString();
    if (object instanceof ArrayReference array) {
      b.append(",\"items\":[");
      for (int i = 0; i < array.length(); i++) b.append(i == 0 ? "" : ",").append(Runner.quote(value(array.getValue(i), todo)));
      return b.append(']').toString();
    }
    boolean box = BOXES.contains(type);
    if (!box && !types.contains(type)) {
      if (type.equals("java.lang.StringBuilder") || (type.startsWith("java.time.") && object.referenceType().fieldByName("detailMessage") == null)) {
        // Its text says what it holds. A class that is not public goes by the name of the one it extends.
        String text = ask(object, "toString");
        ReferenceType known = object.referenceType();
        while (known instanceof ClassType c && !c.isPublic() && c.superclass() != null) known = c.superclass();
        StringBuilder said = new StringBuilder("\"id\":").append(number).append(",\"type\":").append(Runner.quote(simple(known.name())));
        return said.append(text == null ? "" : ",\"text\":" + Runner.quote(text)).append(",\"opaque\":true,\"said\":true").toString();
      }
      // An object of the JDK: its class is enough, what it keeps inside is not the program's.
      Field message = object.referenceType().fieldByName("detailMessage");
      if (message != null && object.getValue(message) instanceof StringReference s) b.append(",\"text\":").append(Runner.quote(s.value()));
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

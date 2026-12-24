package course.lab;

import com.sun.jdi.ArrayReference;
import com.sun.jdi.BooleanValue;
import com.sun.jdi.Bootstrap;
import com.sun.jdi.Field;
import com.sun.jdi.IntegerValue;
import com.sun.jdi.Location;
import com.sun.jdi.ObjectReference;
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
import com.sun.jdi.event.ThreadDeathEvent;
import com.sun.jdi.event.VMDeathEvent;
import com.sun.jdi.event.VMDisconnectEvent;
import com.sun.jdi.request.ClassPrepareRequest;
import com.sun.jdi.request.EventRequest;
import com.sun.jdi.request.EventRequestManager;
import com.sun.jdi.request.ExceptionRequest;
import com.sun.jdi.request.ThreadDeathRequest;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Records a program with several threads, one thread at a time and always in the same order.
 *
 * <p>Between two lines of the program every thread of it is stopped here. The recorder lets one go
 * on, until its next line, until it has to wait or until it ends; the others do not move. So the
 * order of the recording is not the one the system would have given: it is one of the possible
 * ones, chosen, and the same in every run and on every machine. A thread goes on until it waits or
 * ends, and then the next one, in the order they were started; turns.txt, beside the programs, can
 * say another order for one of them: {@code Race: main*3 a b a b}.
 *
 * <p>A step says, besides what {@link Tracer} records, what each thread is doing: its state, as
 * Thread.getState names it, what it waits for, and the carrier a virtual thread is mounted on. The
 * frames of the stack say whose they are. When no thread can go on the program is stopped there,
 * and the last step says so (stuck): the real one would wait forever.
 */
final class Weaver {
  /** What does not depend on the machine: how many carriers, and in how many parts a parallel stream may be split. */
  private static final String FIXED = "-Djdk.virtualThreadScheduler.parallelism=2 -Djdk.virtualThreadScheduler.maxPoolSize=2 -Djava.util.concurrent.ForkJoinPool.common.parallelism=1";
  /** How long a thread that was let go may take to say that it waits. */
  private static final int CALM = 350, SLEEP = 8000;

  private static final class Lane {
    final ThreadReference thread;
    final String name;
    final boolean virtual;
    /** Whether it is held here, whether it stands before a line of the program, and whether it is over. */
    boolean held, ready, over;
    /** The line about to run, the frames, and the lines where the older ones wait. */
    int pending, depth;
    final Map<Integer, Integer> waiting = new HashMap<>();
    String fails;

    Lane(ThreadReference thread, String name, boolean virtual) {
      this.thread = thread;
      this.name = name;
      this.virtual = virtual;
    }
  }

  private final Tracer tracer;
  private final List<Lane> lanes = new ArrayList<>();
  private final Set<Long> foreign = new HashSet<>();
  private final List<Long> carriers = new ArrayList<>();
  /** What a thread can be parked on, and the number of the object that the program knows it by. */
  private final Map<Long, Integer> parked = new HashMap<>();
  /** The pools that have been seen: the object the program has, and the one that does the work. */
  private final Map<ObjectReference, ObjectReference> pools = new LinkedHashMap<>();
  /** The arrays that a list has had, one after the other. */
  private final Map<Long, Integer> versions = new HashMap<>();
  private final Deque<String> turns = new ArrayDeque<>();
  private VirtualMachine vm;
  private Lane moved;
  private String how;
  private boolean dead;

  private Weaver(Tracer tracer) { this.tracer = tracer; }

  /** The turns that turns.txt asks for one program, or none. */
  private static List<String> turns(Path file) throws Exception {
    Path all = file.resolveSibling("turns.txt");
    String name = file.getFileName().toString().replaceFirst("\\.java$", "");
    List<String> found = new ArrayList<>();
    if (!Files.exists(all)) return found;
    for (String line : Files.readAllLines(all, StandardCharsets.UTF_8)) {
      if (!line.startsWith(name + ":")) continue;
      for (String turn : line.substring(name.length() + 1).trim().split("\\s+")) {
        String[] times = turn.split("\\*");
        for (int i = 0; i < (times.length > 1 ? Integer.parseInt(times[1]) : 1); i++) found.add(times[0]);
      }
    }
    return found;
  }

  static boolean run(Tracer tracer, Path file, Path work, String main) throws Exception {
    Weaver weaver = new Weaver(tracer);
    weaver.turns.addAll(turns(file));
    tracer.weaver = weaver;
    return weaver.weave(work, main);
  }

  private boolean weave(Path work, String main) throws Exception {
    LaunchingConnector connector = Bootstrap.virtualMachineManager().defaultConnector();
    Map<String, Connector.Argument> args = connector.defaultArguments();
    args.get("main").setValue(main);
    args.get("options").setValue(FIXED + " -Duser.language=en -Duser.country=US -Duser.timezone=UTC -Dstdout.encoding=UTF-8 -Dstderr.encoding=UTF-8 -cp \"" + work + "\"");
    vm = connector.launch(args);
    Process process = vm.process();
    process.getOutputStream().close();
    Thread out = Tracer.pump(process.getInputStream(), tracer.printed);
    Tracer.pump(process.getErrorStream(), OutputStream.nullOutputStream());
    EventRequestManager requests = vm.eventRequestManager();
    for (String type : tracer.types) {
      ClassPrepareRequest prepare = requests.createClassPrepareRequest();
      prepare.addClassFilter(type);
      prepare.enable();
    }
    try {
      Lane first = begin(main);
      how = "runs";
      record(first, 0, false, null);
      Lane now = first;
      boolean whole = true;
      while (true) {
        now = next(now);
        if (now == null) break;
        if (tracer.steps.size() >= Tracer.MAX_STEPS) {
          whole = false;
          break;
        }
      }
      if (!dead) vm.exit(0);
      out.join(2000);
      return whole;
    } catch (com.sun.jdi.VMDisconnectedException gone) {
      out.join(2000);
      return true;
    }
  }

  /** The program right before its first line. */
  private Lane begin(String main) throws Exception {
    while (true) {
      EventSet set = vm.eventQueue().remove();
      for (Event event : set) {
        if (event instanceof ClassPrepareEvent e) prepare(e);
        if (event instanceof BreakpointEvent e && e.location().method().name().equals("main")) {
          for (ThreadReference t : vm.allThreads()) if (!t.equals(e.thread())) foreign.add(t.uniqueID());
          EventRequestManager requests = vm.eventRequestManager();
          ThreadDeathRequest ends = requests.createThreadDeathRequest();
          ends.enable();
          ExceptionRequest thrown = requests.createExceptionRequest(null, false, true);
          thrown.enable();
          Lane lane = new Lane(e.thread(), "main", false);
          lanes.add(lane);
          lane.ready = true;
          lane.held = true;
          lane.pending = e.location().lineNumber();
          lane.depth = tracer.frames(e.thread()).size();
          lane.thread.suspend();
          moved = lane;
          set.resume();
          return lane;
        }
      }
      set.resume();
    }
  }

  /** Every line of the program stops the thread that gets to it. */
  private void prepare(ClassPrepareEvent e) throws Exception {
    Set<String> seen = new HashSet<>();
    for (Location at : e.referenceType().allLineLocations()) {
      if (at.method().isBridge() || at.method().isSynthetic() && !at.method().name().startsWith("lambda$")) continue;
      // A line that the compiler wrote in several pieces, one after the other, is one line.
      if (!seen.add(at.method() + " " + at.lineNumber()) && !loops(at)) continue;
      vm.eventRequestManager().createBreakpointRequest(at).enable();
    }
  }

  /** Whether the program comes back to a piece of a line that is not its first one: the step of a for. */
  private static boolean loops(Location at) throws Exception {
    List<Location> all = at.method().allLineLocations();
    int i = all.indexOf(at);
    return i > 0 && all.get(i - 1).lineNumber() > at.lineNumber();
  }

  // ---------------------------------------------------------------- whose turn it is

  /** Gives one turn, and says who had it; null when nobody can go on. */
  private Lane next(Lane last) throws Exception {
    while (!turns.isEmpty()) {
      String name = turns.poll();
      Lane lane = lanes.stream().filter(l -> l.name.equals(name)).findFirst().orElse(null);
      if (lane == null || lane.over) throw new IllegalStateException("turns.txt gives a turn to " + name + ", which is not running");
      if (go(lane, asleep(lane))) return lane;
      return lane;
    }
    if (dead) return null;
    int from = lanes.indexOf(last);
    // The one that was running, while it can; then the others, in the order they were started.
    List<Lane> order = new ArrayList<>();
    for (int i = 0; i < lanes.size(); i++) order.add(lanes.get((from + i) % lanes.size()));
    for (Lane lane : order) if (!lane.over && lane.ready) { go(lane, false); return lane; }
    for (Lane lane : order) if (!lane.over && !asleep(lane) && go(lane, false)) return lane;
    for (Lane lane : order) if (!lane.over && asleep(lane) && !idle(lane) && go(lane, true)) return lane;
    // Nobody can: either only the ones that do not count are left, or the program waits forever.
    if (lanes.stream().anyMatch(l -> !l.over && !daemon(l))) {
      tracer.steps.get(tracer.steps.size() - 1).append(",\"stuck\":true");
    }
    return null;
  }

  private boolean asleep(Lane lane) { return !lane.ready && !lane.over && state(lane).equals("TIMED_WAITING"); }

  /** Whether it is a worker of a pool with no task, waiting for one. */
  private boolean idle(Lane lane) { return !lane.ready && lane.depth == 0; }

  /** Lets one thread go on until its next line, until it waits or until it ends. False when it waited before and still does. */
  private boolean go(Lane lane, boolean sleeping) throws Exception {
    boolean waited = !lane.ready;
    int ran = lane.pending;
    lane.ready = false;
    release(lane);
    long since = System.currentTimeMillis(), limit = since + (sleeping ? SLEEP : 60000);
    String calm = null;
    while (true) {
      EventSet set = vm.eventQueue().remove(10);
      if (set != null) {
        Lane arrived = events(set, lane);
        if (dead) return true;
        if (lane.over) {
          how = "ends";
          if (over()) {
            // Nothing keeps the program: the daemons stop wherever they were.
            if (lane.fails == null) record(lane, ran, false, null);
            finished();
            set.resume();
            return true;
          }
          set.resume();
          settle(lane);
          vm.suspend();
          try {
            if (lane.fails == null || lane != lanes.get(0)) record(lane, ran, false, null);
          } finally {
            vm.resume();
          }
          return true;
        }
        if (arrived == lane) {
          hold(lane);
          set.resume();
          settle(lane);
          vm.suspend();
          try {
            Location at = tracer.frames(lane.thread).isEmpty() ? null : top(lane).location();
            int depth = tracer.frames(lane.thread).size();
            int line = at == null ? 0 : at.lineNumber();
            if (waited && lane.depth == 0) {
              // A worker that was waiting for a task takes one: no line of the program has run yet.
              how = "takes";
              lane.depth = depth;
              lane.pending = line;
              record(lane, line, false, null);
            } else {
              int ended = depth < lane.depth ? lane.waiting.getOrDefault(depth, ran) : ran;
              if (depth > lane.depth) lane.waiting.put(lane.depth, ran);
              boolean call = depth > lane.depth;
              lane.depth = depth;
              lane.pending = line;
              how = "runs";
              record(lane, ended, call, null);
            }
          } finally {
            vm.resume();
          }
          return true;
        }
        set.resume();
        since = System.currentTimeMillis();
        calm = null;
        continue;
      }
      String state = state(lane);
      long now = System.currentTimeMillis();

      if (state.equals("RUNNABLE") || !state.equals(calm)) {
        calm = state;
        since = now;
        if (!state.equals("TIMED_WAITING") || sleeping || waited) {
          if (now > limit) throw new IllegalStateException(lane.name + " takes too long, " + state);
          continue;
        }
      }
      if (now > limit) throw new IllegalStateException(lane.name + " takes too long, " + state);
      if (sleeping) continue;
      if (now - since < CALM && !(state.equals("TIMED_WAITING") && !waited)) continue;
      // It waits.
      hold(lane);
      if (waited) return false;
      settle(lane);
      vm.suspend();
      try {
        int depth = tracer.frames(lane.thread).size();
        if (depth < lane.depth) ran = lane.waiting.getOrDefault(depth, ran);
        lane.depth = depth;
        how = "waits";
        record(lane, ran, false, null);
      } finally {
        vm.resume();
      }
      return true;
    }
  }


  /** What a set of events says: classes that are ready, threads that got to a line or that ended. */
  private Lane events(EventSet set, Lane going) throws Exception {
    Lane arrived = null;
    for (Event event : set) {
      if (event instanceof ClassPrepareEvent e) prepare(e);
      if (event instanceof BreakpointEvent e) {
        Lane lane = lane(e.thread());
        lane.ready = true;
        if (lane != going) {
          lane.pending = e.location().lineNumber();
          lane.depth = tracer.frames(e.thread()).size();
          hold(lane);
        }
        if (lane == going) arrived = lane;
      }
      if (event instanceof ExceptionEvent e && tracer.frames(e.thread()).size() > 0) {
        Lane lane = lane(e.thread());
        lane.fails = e.exception().referenceType().name();
        if (lane == lanes.get(0)) {
          List<StackFrame> own = tracer.frames(e.thread());
          how = "runs";
          moved = lane;
          tracer.snapshot(e.thread(), own.get(own.size() - 1).location().lineNumber(), false, false, e.exception());
        }
      }
      if (event instanceof ThreadDeathEvent e) {
        for (Lane lane : lanes) if (lane.thread.equals(e.thread())) lane.over = true;
      }
      if (event instanceof VMDeathEvent || event instanceof VMDisconnectEvent) dead = true;
    }
    return arrived;
  }

  /** The threads that have just been started get to their first line of the program, or wait, before anything else is told. */
  private void settle(Lane going) throws Exception {
    long since = System.currentTimeMillis();
    while (true) {
      meet();
      List<Lane> loose = lanes.stream().filter(l -> l != going && !l.over && !l.held).toList();
      if (loose.isEmpty()) return;
      EventSet set = vm.eventQueue().remove(10);
      if (set != null) {
        events(set, going);
        set.resume();
        if (dead) return;
        since = System.currentTimeMillis();
        continue;
      }
      if (System.currentTimeMillis() - since < CALM) continue;
      for (Lane lane : loose) if (!state(lane).equals("RUNNABLE") || lane.virtual) hold(lane);
      if (System.currentTimeMillis() - since > 20000) throw new IllegalStateException("a thread does not get to its first line: " + loose.get(0).name);
    }
  }

  /** The threads that are alive and had not been seen. */
  private void meet() throws Exception {
    for (ThreadReference t : vm.allThreads()) if (!foreign.contains(t.uniqueID())) lane(t);
    for (ReferenceType type : vm.classesByName("java.lang.ThreadBuilders$BoundVirtualThread")) for (ObjectReference o : type.instances(0)) lane((ThreadReference) o);
    for (ReferenceType type : vm.classesByName("java.lang.VirtualThread")) {
      List<ObjectReference> all = new ArrayList<>(type.instances(0));
      all.sort(java.util.Comparator.comparingLong(this::id));
      for (ObjectReference o : all) if (number(o, "state") != 0) lane((ThreadReference) o);
    }
  }

  private long id(ObjectReference thread) { return ((com.sun.jdi.LongValue) thread.getValue(thread.referenceType().fieldByName("tid"))).value(); }

  private Lane lane(ThreadReference thread) {
    for (Lane lane : lanes) if (lane.thread.equals(thread)) return lane;
    boolean virtual = thread.referenceType().name().contains("VirtualThread");
    String name = text(thread, "name");
    if (!virtual && (name.startsWith("ForkJoinPool-1") || name.startsWith("VirtualThread-") || name.equals("DestroyJavaVM") || name.startsWith("Common-Cleaner") || name.startsWith("JNA") || name.startsWith("process "))) {
      foreign.add(thread.uniqueID());
      return new Lane(thread, name, false);
    }
    if (virtual && name.isEmpty()) name = "virtual " + (1 + lanes.stream().filter(l -> l.virtual).count());
    Lane lane = new Lane(thread, name, virtual);
    lanes.add(lane);
    return lane;
  }

  private static void hold(Lane lane) {
    if (lane.held) return;
    lane.thread.suspend();
    lane.held = true;
  }

  private static void release(Lane lane) {
    if (!lane.held) return;
    lane.held = false;
    lane.thread.resume();
  }

  private StackFrame top(Lane lane) throws Exception {
    List<StackFrame> own = tracer.frames(lane.thread);
    return own.get(own.size() - 1);
  }

  /** Whether main and every other thread that counts have ended. */
  private boolean over() { return lanes.stream().allMatch(l -> l.over || daemon(l)); }

  /** The program ends, whatever the daemons were doing. */
  private void finished() throws Exception {
    if (lanes.stream().allMatch(l -> l.over)) return;
    int at = tracer.steps.size() - 1;
    tracer.steps.get(at).append(",\"quits\":true");
    dead = true;
  }

  // ---------------------------------------------------------------- what is told of each thread


  private void record(Lane lane, int line, boolean call, ObjectReference exception) throws Exception {
    moved = lane;
    tracer.snapshot(lanes.get(0).thread, line, call, false, exception);
  }

  /** The frames of every thread, one after the other, and whose each one is. */
  List<StackFrame> frames(List<Integer> whose) throws Exception {
    List<StackFrame> all = new ArrayList<>();
    for (int i = 0; i < lanes.size(); i++) {
      if (lanes.get(i).over) continue;
      for (StackFrame f : tracer.frames(lanes.get(i).thread)) {
        all.add(f);
        whose.add(i);
      }
    }
    return all;
  }

  /** The object of each thread and of each pool, and whether it is alive: a pool is while it has threads. */
  Map<ObjectReference, Boolean> threads() {
    Map<ObjectReference, Boolean> all = new LinkedHashMap<>();
    for (Lane lane : lanes) all.put(lane.thread, !lane.over);
    pools.forEach((shown, pool) -> all.put(shown, lanes.stream().anyMatch(l -> l != lanes.get(0) && !l.over) && workers(pool) > 0));
    return all;
  }

  private static int workers(ObjectReference pool) { return number((ObjectReference) get(pool, "ctl"), "value") & ((1 << 29) - 1); }

  /** The threads of a step, as JSON, after a comma. */
  String json() {
    List<String> all = new ArrayList<>();
    for (Lane lane : lanes) {
      String state = lane.over ? "TERMINATED" : state(lane), waits = lane.over || state.equals("RUNNABLE") ? null : lock(lane);
      if (waits != null && waits.startsWith(",\"joins\":") && lanes.get(Integer.parseInt(waits.substring(9))).over) {
        // What it waited for is over: it can go on as soon as it has a turn.
        state = "RUNNABLE";
        waits = null;
      }
      StringBuilder b = new StringBuilder("{\"name\":").append(Runner.quote(lane.name)).append(",\"state\":\"").append(state).append('"');
      if (lane.virtual) {
        b.append(",\"virtual\":true");
        Value carrier = lane.over ? null : lane.thread.getValue(lane.thread.referenceType().fieldByName("carrierThread"));
        if (carrier instanceof ObjectReference c) {
          if (!carriers.contains(c.uniqueID())) carriers.add(c.uniqueID());
          b.append(",\"carrier\":").append(carriers.indexOf(c.uniqueID()) + 1);
        }
      } else if (!lane.over && daemon(lane)) b.append(",\"daemon\":true");
      if (!lane.over) b.append(",\"at\":").append(lane.pending);
      if (waits != null) b.append(waits);
      if (lane.fails != null) b.append(",\"fails\":").append(Runner.quote(lane.fails));
      all.add(b.append('}').toString());
    }
    return ",\"threads\":[" + String.join(",", all) + "],\"moved\":" + lanes.indexOf(moved) + ",\"how\":\"" + how + "\"";
  }

  /** The number of the thread that a reference to a Thread is, or -1. */
  int number(ObjectReference thread) {
    for (int i = 0; i < lanes.size(); i++) if (lanes.get(i).thread.equals(thread)) return i;
    return -1;
  }

  /** What a thread that waits is waiting for: an object that was described, by its number (a monitor, a lock, a Future, a latch), or the thread of a join. */
  private String lock(Lane lane) {
    ObjectReference on = null;
    try {
      if (!lane.virtual) on = lane.thread.currentContendedMonitor();
    } catch (Exception unknown) {
      // It may still say what it is parked on.
    }
    if (on == null && get(lane.thread, "parkBlocker") instanceof ObjectReference blocker) on = blocker;
    if (on == null) return null;
    if (on instanceof ThreadReference t && number(t) >= 0) return ",\"joins\":" + number(t);
    for (int i = 0; i < lanes.size(); i++) {
      // The end of a virtual thread is a latch of its own.
      if (lanes.get(i).virtual && get(lanes.get(i).thread, "termination") instanceof ObjectReference latch && on.equals(get(latch, "sync"))) return ",\"joins\":" + i;
    }
    Integer known = parked.get(on.uniqueID());
    return known == null ? null : ",\"waits\":\"@" + known + "\"";
  }

  /** The thread that owns the monitor of an object; nothing when it is free. */
  String monitor(ObjectReference object) {
    parked.putIfAbsent(object.uniqueID(), Integer.parseInt(tracer.value(object, new ArrayDeque<>()).substring(1)));
    try {
      ThreadReference owner = object.owningThread();
      return owner == null || number(owner) < 0 ? "" : ",\"owner\":" + number(owner);
    } catch (Exception unknown) {
      return "";
    }
  }

  /** What an object of the JDK that several threads use says of itself, as the inside of a JSON object, or null when it is not one of the known ones. */
  String shared(ObjectReference object, String type, int number, Deque<ObjectReference> todo) {
    if (object instanceof ThreadReference t) {
      int lane = number(t);
      boolean virtual = type.contains("VirtualThread");
      String state = lane < 0 ? "NEW" : lanes.get(lane).over ? "TERMINATED" : state(lanes.get(lane));
      return "\"type\":\"Thread\",\"thread\":{\"name\":" + Runner.quote(lane < 0 ? text(object, "name") : lanes.get(lane).name) + ",\"state\":\"" + state + "\"" + (virtual ? ",\"virtual\":true" : "") + (lane < 0 ? "" : ",\"lane\":" + lane) + "}";
    }
    if (get(object, "sync") instanceof ObjectReference sync) parked.put(sync.uniqueID(), number);
    switch (type) {
      case "java.util.concurrent.locks.ReentrantLock" -> {
        ObjectReference sync = (ObjectReference) get(object, "sync");
        int owner = get(sync, "exclusiveOwnerThread") instanceof ThreadReference t ? number(t) : -1;
        return "\"type\":\"ReentrantLock\",\"lock\":{\"holds\":" + number(sync, "state") + (owner < 0 ? "" : ",\"owner\":" + owner) + "}";
      }
      case "java.util.concurrent.CountDownLatch" -> { return "\"type\":\"CountDownLatch\",\"text\":\"" + number((ObjectReference) get(object, "sync"), "state") + "\""; }
      case "java.util.concurrent.atomic.AtomicInteger", "java.util.concurrent.atomic.AtomicLong" -> { return "\"type\":\"" + Tracer.simple(type) + "\",\"text\":\"" + get(object, "value") + "\""; }
      // The Future of an executor of virtual threads is a FutureTask that also knows its thread.
      case "java.util.concurrent.FutureTask", "java.util.concurrent.ThreadPerTaskExecutor$ThreadBoundFuture" -> {
        int state = number(object, "state");
        String outcome = state == 2 ? tracer.element(get(object, "outcome"), todo) : state == 3 ? Runner.quote(failure((ObjectReference) get(object, "outcome"))) : null;
        return "\"type\":\"Future\",\"future\":{\"state\":\"" + (state < 2 ? "empty" : state == 2 ? "done" : state == 3 ? "failed" : "cancelled") + "\"" + (outcome == null ? "" : ",\"holds\":" + outcome) + "}";
      }
      case "java.util.concurrent.ThreadPoolExecutor", "java.util.concurrent.ScheduledThreadPoolExecutor" -> { return pool(object, object, todo); }
      case "java.util.concurrent.CopyOnWriteArrayList" -> {
        ArrayReference cells = (ArrayReference) get(object, "array");
        versions.putIfAbsent(cells.uniqueID(), versions.size() + 1);
        return "\"type\":\"CopyOnWriteArrayList\",\"inside\":{\"kind\":\"fixed\",\"version\":" + versions.get(cells.uniqueID()) + ",\"cells\":" + tracer.elements(cells, 0, cells.length(), todo) + "}";
      }
      default -> {
        if (type.startsWith("java.lang.ThreadBuilders$")) return "\"type\":\"Thread.Builder\"";
        if (type.matches("java\\.util\\.Collections\\$Synchronized(RandomAccess)?List")) return "\"type\":\"synchronizedList\"";
        if (type.startsWith("java.util.concurrent.Executors$") && get(object, "e") instanceof ObjectReference inner && inner.referenceType().name().endsWith("ThreadPoolExecutor")) return pool(object, inner, todo);
        return null;
      }
    }
  }

  /** Whether a message names an object by its hash, which is another one in every run. */
  static boolean varies(String message) { return message.matches("(?s).*(@|0x)[0-9a-f]{4,}.*"); }

  /** An exception as the drawing writes it in a box: its class and its message. */
  private static String failure(ObjectReference exception) {
    String text = text(exception, "detailMessage");
    return Tracer.simple(exception.referenceType().name()) + (text.isEmpty() ? "" : ": " + text);
  }

  /** The tasks that wait in the queue of a pool, by their numbers, how many threads it has, and whether it still takes tasks. */
  private String pool(ObjectReference shown, ObjectReference pool, Deque<ObjectReference> todo) {
    pools.put(shown, pool);
    int threads = workers(pool), state = number((ObjectReference) get(pool, "ctl"), "value") >> 29;
    List<String> tasks = new ArrayList<>();
    ObjectReference queue = (ObjectReference) get(pool, "workQueue");
    if (get(queue, "head") instanceof ObjectReference head) {
      for (ObjectReference node = (ObjectReference) get(head, "next"); node != null && tasks.size() < 20; node = (ObjectReference) get(node, "next")) tasks.add(Runner.quote(tracer.value(get(node, "item"), todo)));
    }
    return "\"type\":\"ExecutorService\",\"pool\":{\"state\":\"" + (state < 0 ? "RUNNING" : state == 0 ? "SHUTDOWN" : state == 1 ? "STOP" : "TERMINATED") + "\",\"threads\":" + threads + ",\"queue\":[" + String.join(",", tasks) + "]}";
  }

  boolean daemon(Lane lane) {
    if (lane.virtual) return true;
    return get(lane.thread, "holder") instanceof ObjectReference holder && get(holder, "daemon") instanceof BooleanValue b && b.value();
  }

  /** The state of a thread, as Thread.getState names it, read from where that method reads it. */
  private String state(Lane lane) {
    if (lane.virtual) {
      int state = number(lane.thread, "state") & 0xff;
      for (String name : List.of("TERMINATED", "PARKED", "PINNED", "TIMED_PARKED", "TIMED_PINNED")) {
        if (state == constant(lane, name)) return name.equals("TERMINATED") ? name : name.startsWith("TIMED") ? "TIMED_WAITING" : "WAITING";
      }
      return state == 0 ? "NEW" : "RUNNABLE";
    }
    int status = get(lane.thread, "holder") instanceof ObjectReference holder ? number(holder, "threadStatus") : 0;
    if ((status & 0x0004) != 0) return "RUNNABLE";
    if ((status & 0x0400) != 0) return "BLOCKED";
    if ((status & 0x0010) != 0) return "WAITING";
    if ((status & 0x0020) != 0) return "TIMED_WAITING";
    if ((status & 0x0002) != 0) return "TERMINATED";
    return (status & 0x0001) == 0 ? "NEW" : "RUNNABLE";
  }

  private static int constant(Lane lane, String name) {
    Field field = lane.thread.referenceType().fieldByName(name);
    return field == null ? -1 : ((IntegerValue) lane.thread.referenceType().getValue(field)).value();
  }

  private static Value get(ObjectReference object, String name) {
    Field field = object.referenceType().fieldByName(name);
    return field == null ? null : object.getValue(field);
  }

  private static int number(ObjectReference object, String name) { return get(object, name) instanceof IntegerValue i ? i.value() : 0; }

  private static String text(ObjectReference object, String name) { return get(object, name) instanceof StringReference s ? s.value() : ""; }
}

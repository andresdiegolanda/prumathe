package course.lab;

import com.sun.source.tree.AssignmentTree;
import com.sun.source.tree.BlockTree;
import com.sun.source.tree.CompilationUnitTree;
import com.sun.source.tree.ExpressionTree;
import com.sun.source.tree.IdentifierTree;
import com.sun.source.tree.LineMap;
import com.sun.source.tree.MemberSelectTree;
import com.sun.source.tree.MethodInvocationTree;
import com.sun.source.tree.MethodTree;
import com.sun.source.tree.Tree;
import com.sun.source.tree.VariableTree;
import com.sun.source.util.JavacTask;
import com.sun.source.util.SourcePositions;
import com.sun.source.util.TreePath;
import com.sun.source.util.TreePathScanner;
import com.sun.source.util.Trees;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import javax.lang.model.type.DeclaredType;
import javax.lang.model.type.TypeKind;
import javax.lang.model.type.TypeMirror;
import javax.lang.model.util.Types;
import javax.tools.ToolProvider;

/**
 * The stream pipelines of a program, and what travelled through each one.
 *
 * <p>The compiler says the stations of each pipeline: its source, its intermediate operations and
 * its terminal one. To know which element went through which station, and in which order, the
 * program is rewritten with one more station after each one, a peek that writes down what goes by
 * ({@link Tape#pass}), and runs once more; the elements and their order are the ones of that run,
 * which has to print the same as the original. An element that leaves a station and does not come
 * out of the next one stayed there. For collect, reduce and the sums, the same terminal operation
 * is then asked for its result with the first element that reached it, with the first two, and so
 * on: that is what it had after each one.
 */
final class Pipes extends TreePathScanner<Void, Void> {
  private static final Set<String> DROPS = Set.of("filter", "distinct", "limit", "skip", "takeWhile", "dropWhile");
  private static final Set<String> GROWS = Set.of("collect", "reduce", "sum", "average", "summaryStatistics", "toList");

  /** One operation: its number in the program, its name, its line, its text, whether it is the source, an operation in the middle or the end, and what it does with an element. */
  private record Station(int id, String name, int line, String text, String kind, String does) {
    String json() {
      return "{\"name\":" + Runner.quote(name) + ",\"line\":" + line + ",\"text\":" + Runner.quote(text) + ",\"kind\":\"" + kind + "\",\"does\":\"" + does + "\"}";
    }
  }

  private static final class Pipe {
    int from, to;
    String variable, on;
    final List<Station> stations = new ArrayList<>();
  }

  /** What one run of a pipeline did, as JSON, with the lines of the statement that has its terminal operation, and the one of that operation. */
  record Run(int from, int to, int end, String json) {}

  private final Trees trees;
  private final SourcePositions positions;
  private final CompilationUnitTree unit;
  private final LineMap lines;
  private final String source;
  private final Types types;
  private final TypeMirror base;
  private final List<Pipe> pipes = new ArrayList<>();
  private final Map<String, Pipe> named = new HashMap<>();
  private final Map<Integer, StringBuilder> insert = new TreeMap<>();
  private int stations;

  private Pipes(JavacTask task, CompilationUnitTree unit, String source) {
    this.trees = Trees.instance(task);
    this.positions = trees.getSourcePositions();
    this.unit = unit;
    this.lines = unit.getLineMap();
    this.source = source;
    this.types = task.getTypes();
    this.base = types.erasure(task.getElements().getTypeElement("java.util.stream.BaseStream").asType());
  }

  static String json(Runner.Compiled c, Set<String> more) throws Exception {
    if (!more.contains("pipes")) return "";
    StringBuilder b = new StringBuilder(",\"pipes\":[");
    boolean first = true;
    for (Pipe p : read(c).pipes) {
      b.append(first ? "" : ",").append("{\"line\":").append(p.from).append(",\"to\":").append(p.to).append(p.variable == null ? "" : ",\"variable\":" + Runner.quote(p.variable)).append(p.on == null ? "" : ",\"on\":" + Runner.quote(p.on)).append(",\"stations\":[");
      for (int i = 0; i < p.stations.size(); i++) b.append(i == 0 ? "" : ",").append(p.stations.get(i).json());
      b.append("]}");
      first = false;
    }
    return b.append(']').toString();
  }

  /** What travelled through each pipeline that had a terminal operation, in the order they ran. */
  static List<Run> run(Runner.Compiled c, String main, String printed) throws Exception {
    Pipes p = read(c);
    if (p.pipes.isEmpty()) return List.of();
    return p.runs(Evaluator.again(c, main, printed, p.rewritten()));
  }

  private static Pipes read(Runner.Compiled c) throws Exception {
    JavacTask task = (JavacTask) ToolProvider.getSystemJavaCompiler().getTask(null, null, d -> { }, null, null, List.of(new Runner.Source(c.unit(), c.source())));
    CompilationUnitTree unit = task.parse().iterator().next();
    task.analyze();
    Pipes one = new Pipes(task, unit, c.source());
    one.scan(unit, null);
    return one;
  }

  @Override
  public Void visitMethod(MethodTree tree, Void none) {
    BlockTree body = tree.getBody();
    if (tree.getName().contentEquals("main") && body != null) put(from(body) + 1, " course.lab.Tape.start();");
    return super.visitMethod(tree, none);
  }

  @Override
  public Void visitMethodInvocation(MethodInvocationTree tree, Void none) {
    if (!stream(tree) && !along(receiver(tree))) return super.visitMethodInvocation(tree, none);
    // From the last call back to the source; what the lambdas inside do with other streams is theirs.
    List<MethodInvocationTree> calls = new ArrayList<>();
    ExpressionTree at = tree;
    while (at instanceof MethodInvocationTree call && (stream(call) || along(receiver(call)))) {
      calls.add(0, call);
      at = receiver(call);
    }
    Pipe pipe = new Pipe();
    if (at instanceof IdentifierTree name && stream(at) && named.containsKey(name.getName().toString())) {
      Pipe before = named.get(name.getName().toString());
      pipe.stations.addAll(before.stations);
      pipe.on = name.getName().toString();
    }
    Tree statement = tree;
    for (TreePath path = getCurrentPath(); path != null && !(path.getLeaf() instanceof BlockTree); path = path.getParentPath()) statement = path.getLeaf();
    pipe.from = line(from(statement));
    pipe.to = line(to(statement) - 1);
    if (stream(tree)) {
      Tree parent = getCurrentPath().getParentPath().getLeaf();
      if (parent instanceof VariableTree v) pipe.variable = v.getName().toString();
      if (parent instanceof AssignmentTree a && a.getVariable() instanceof IdentifierTree v) pipe.variable = v.getName().toString();
      if (pipe.variable != null) named.put(pipe.variable, pipe);
    }
    for (MethodInvocationTree call : calls) {
      ExpressionTree on = receiver(call);
      boolean source = pipe.stations.isEmpty(), last = !stream(call) && call == calls.get(calls.size() - 1);
      int name = name(call);
      String called = call.getMethodSelect() instanceof MemberSelectTree m ? m.getIdentifier().toString() : call.getMethodSelect().toString();
      String text = (source ? this.source.substring(from(call), to(call)) : this.source.substring(name, to(call))).replaceAll("\\s+", " ");
      Station station = new Station(stations++, called, line(name), text, source ? "source" : last ? "end" : "middle", DROPS.contains(called) ? "drops" : called.equals("sorted") ? "holds" : Set.of("flatMap", "mapMulti").contains(called) ? "many" : "one");
      if (last) {
        int before = pipe.stations.isEmpty() ? -1 : pipe.stations.get(pipe.stations.size() - 1).id;
        TypeMirror result = type(call), of = type(on);
        String kind = types.erasure(of).toString().replaceFirst("^java\\.util\\.stream\\.", ""), element = kind.equals("Stream") ? ((DeclaredType) of).getTypeArguments().get(0).toString() : null;
        String shown = result.getKind() == TypeKind.VOID ? null : (result.getKind().isPrimitive() ? types.boxedClass((javax.lang.model.type.PrimitiveType) result).asType() : result).toString();
        String with = element == null ? shown == null ? "" : "<" + shown + ">" : shown == null ? "<" + element + ">" : "<" + element + "," + shown + ">";
        insert.computeIfAbsent(from(calls.get(0)), k -> new StringBuilder()).insert(0, "course.lab.Tape." + with + (shown == null ? "run" : "end") + (element == null ? kind.replace("Stream", "") : "") + "(" + station.id + ", " + before + (shown == null ? "" : ", " + GROWS.contains(called)) + ", ");
        put(to(on), ", $s -> $s");
        put(to(call), ")");
      } else {
        put(to(call), ".peek($v -> course.lab.Tape.pass(" + station.id + ", $v))");
      }
      pipe.stations.add(station);
    }
    pipes.add(pipe);
    return null;
  }

  private void put(int at, String text) { insert.computeIfAbsent(at, k -> new StringBuilder()).append(text); }

  private String rewritten() {
    StringBuilder b = new StringBuilder();
    int at = 0;
    for (Map.Entry<Integer, StringBuilder> one : insert.entrySet()) {
      b.append(source, at, one.getKey()).append(one.getValue());
      at = one.getKey();
    }
    return b.append(source.substring(at)).toString();
  }

  /** The lines of the log: s, a terminal operation starts; e, an element leaves a station; k, what the operation had after some elements; r, its result; f, the exception that ended it; x, it ended. */
  private List<Run> runs(List<String> log) {
    List<Run> done = new ArrayList<>();
    Pipe pipe = null;
    List<String[]> events = new ArrayList<>(), parts = new ArrayList<>();
    String end = "";
    for (String text : log) {
      String[] f = text.split(" ", -1);
      for (int i = 1; i < f.length; i++) f[i] = URLDecoder.decode(f[i], StandardCharsets.UTF_8);
      switch (f[0]) {
        case "s" -> {
          int id = Integer.parseInt(f[1]);
          pipe = pipes.stream().filter(p -> p.stations.get(p.stations.size() - 1).id == id).findFirst().orElseThrow();
          events.clear();
          parts.clear();
          end = "";
        }
        case "e" -> events.add(f);
        case "k" -> parts.add(f);
        case "r" -> end = ",\"result\":" + f[1];
        case "f" -> end = ",\"fails\":" + Runner.quote(f[1]);
        case "x" -> done.add(new Run(pipe.from, pipe.to, pipe.stations.get(pipe.stations.size() - 1).line, "{\"pipe\":" + pipes.indexOf(pipe) + ",\"events\":[" + events(pipe, events, parts) + "]" + end + "}"));
        default -> throw new IllegalStateException(text);
      }
    }
    return done;
  }

  /** Each event: the station, counting from 0, the element as it left it, how much had been printed, and then, only when there is something to say, what the terminal operation had after it. An element that stayed in a station has its number and a null. */
  private static String events(Pipe pipe, List<String[]> events, List<String[]> parts) {
    List<String> all = new ArrayList<>();
    Map<Integer, Integer> at = new HashMap<>();
    for (int i = 0; i < pipe.stations.size(); i++) at.put(pipe.stations.get(i).id, i);
    int last = pipe.stations.size() - 2, arrived = 0;
    for (int i = 0; i < events.size(); i++) {
      String[] e = events.get(i);
      int station = at.get(Integer.parseInt(e[1]));
      String part = "";
      if (station == last && arrived < parts.size()) part = "," + parts.get(arrived++)[1];
      all.add("[" + station + "," + Runner.quote(e[2]) + "," + e[3] + part + "]");
      boolean goesOn = i + 1 < events.size() && at.get(Integer.parseInt(events.get(i + 1)[1])) == station + 1;
      if (station < last && pipe.stations.get(station + 1).does.equals("drops") && !goesOn) all.add("[" + (station + 1) + ",null," + (i + 1 < events.size() ? events.get(i + 1)[3] : e[3]) + "]");
    }
    return String.join(",", all);
  }

  private boolean stream(ExpressionTree tree) {
    if (tree == null) return false;
    TypeMirror type = type(tree);
    return type != null && type.getKind() == TypeKind.DECLARED && types.isAssignable(types.erasure(type), base);
  }

  /** Whether an expression is a stream or would be one: an operation that the compiler rejects has no type, and the pipeline goes on after it all the same. */
  private boolean along(ExpressionTree tree) { return stream(tree) || tree instanceof MethodInvocationTree call && type(call) != null && type(call).getKind() == TypeKind.ERROR && along(receiver(call)); }

  private static ExpressionTree receiver(MethodInvocationTree call) { return call.getMethodSelect() instanceof MemberSelectTree m ? m.getExpression() : null; }

  /** Where the name of the method of a call starts. */
  private int name(MethodInvocationTree call) {
    ExpressionTree select = call.getMethodSelect();
    return select instanceof MemberSelectTree m ? to(select) - m.getIdentifier().length() : from(select);
  }

  private TypeMirror type(Tree tree) { return trees.getTypeMirror(trees.getPath(unit, tree)); }

  private int from(Tree tree) { return (int) positions.getStartPosition(unit, tree); }

  private int to(Tree tree) { return (int) positions.getEndPosition(unit, tree); }

  private int line(int at) { return (int) lines.getLineNumber(at); }
}

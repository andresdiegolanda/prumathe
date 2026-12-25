package course.lab;

import com.sun.source.tree.ArrayAccessTree;
import com.sun.source.tree.AssignmentTree;
import com.sun.source.tree.BinaryTree;
import com.sun.source.tree.BlockTree;
import com.sun.source.tree.BreakTree;
import com.sun.source.tree.CaseTree;
import com.sun.source.tree.ClassTree;
import com.sun.source.tree.CompilationUnitTree;
import com.sun.source.tree.CompoundAssignmentTree;
import com.sun.source.tree.ConditionalExpressionTree;
import com.sun.source.tree.ContinueTree;
import com.sun.source.tree.DoWhileLoopTree;
import com.sun.source.tree.EmptyStatementTree;
import com.sun.source.tree.EnhancedForLoopTree;
import com.sun.source.tree.ExpressionStatementTree;
import com.sun.source.tree.ExpressionTree;
import com.sun.source.tree.ForLoopTree;
import com.sun.source.tree.IdentifierTree;
import com.sun.source.tree.IfTree;
import com.sun.source.tree.LabeledStatementTree;
import com.sun.source.tree.LambdaExpressionTree;
import com.sun.source.tree.LineMap;
import com.sun.source.tree.LiteralTree;
import com.sun.source.tree.MemberSelectTree;
import com.sun.source.tree.MethodInvocationTree;
import com.sun.source.tree.MethodTree;
import com.sun.source.tree.NewClassTree;
import com.sun.source.tree.ParenthesizedTree;
import com.sun.source.tree.ReturnTree;
import com.sun.source.tree.StatementTree;
import com.sun.source.tree.SwitchExpressionTree;
import com.sun.source.tree.SwitchTree;
import com.sun.source.tree.ThrowTree;
import com.sun.source.tree.Tree;
import com.sun.source.tree.TryTree;
import com.sun.source.tree.TypeCastTree;
import com.sun.source.tree.UnaryTree;
import com.sun.source.tree.VariableTree;
import com.sun.source.tree.WhileLoopTree;
import com.sun.source.tree.YieldTree;
import com.sun.source.util.JavacTask;
import com.sun.source.util.SourcePositions;
import com.sun.source.util.TreePath;
import com.sun.source.util.TreePathScanner;
import com.sun.source.util.TreeScanner;
import com.sun.source.util.Trees;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.TreeSet;
import java.util.concurrent.TimeUnit;
import java.util.function.IntSupplier;
import javax.lang.model.element.Element;
import javax.lang.model.element.ElementKind;
import javax.lang.model.element.Modifier;
import javax.lang.model.type.TypeKind;
import javax.lang.model.type.TypeMirror;
import javax.tools.DiagnosticCollector;
import javax.tools.JavaCompiler;
import javax.tools.JavaFileObject;
import javax.tools.StandardJavaFileManager;
import javax.tools.StandardLocation;
import javax.tools.ToolProvider;

/**
 * How every expression of a program was evaluated, part by part, and where its decisions and its
 * loops are.
 *
 * <p>The debugger stops at lines, and an expression happens inside one. So the program is run once
 * more, rewritten: the compiler of the JDK says which parts each expression has and their types,
 * and each part is passed through {@link Tape}, which writes it down and returns it. The order and
 * the values are the ones of that run. A constant expression is evaluated by the compiler in the
 * original program; here its parts are seen too. The rewritten program has to print the same.
 */
final class Evaluator extends TreePathScanner<Void, Void> {
  /** One part of an expression: where it is in it, its type and the types of what it works on. */
  private record Part(int root, int from, int to, String kind, String type, List<String> of, String target, int on, int[] left, List<int[]> right) {}

  /** An expression of the program: its line, its text, the variable it goes to, if any, and its last part. */
  private static final class Root {
    int line, start, last;
    String text, name, into, type;
  }

  /** What one expression did: which one it is, its line, and its text reduced step by step, as JSON; or, with no text, that a loop that never leaves that line starts another turn. */
  record Entry(int root, int line, String json) {}

  private final Trees trees;
  private final SourcePositions positions;
  private final CompilationUnitTree unit;
  private final LineMap lines;
  private final String source;
  private final List<Part> parts = new ArrayList<>();
  private final List<Root> roots = new ArrayList<>();
  private final Map<Integer, StringBuilder> before = new TreeMap<>();
  private final Map<Integer, StringBuilder> after = new TreeMap<>();
  private final List<String> flow = new ArrayList<>();
  private final List<int[]> values = new ArrayList<>();
  private final Map<Integer, List<String>> turns = new TreeMap<>();
  private final List<Each> eaches = new ArrayList<>();

  /** An enhanced for that goes over something that no variable has, as a list that is made in its header: its lines, its variable and its method. */
  record Each(int line, int end, String variable, String method) {}
  private final Deque<int[]> targets = new ArrayDeque<>();
  private final Map<Tree, String> labels = new LinkedHashMap<>();
  private final Map<String, Integer> named = new LinkedHashMap<>();

  private Evaluator(JavacTask task, CompilationUnitTree unit, String source) {
    this.trees = Trees.instance(task);
    this.positions = trees.getSourcePositions();
    this.unit = unit;
    this.lines = unit.getLineMap();
    this.source = source;
  }

  /** The evaluation of every expression, in the order each one ended. */
  static List<Entry> evaluate(Runner.Compiled c, String main, String printed) throws Exception {
    Evaluator e = read(c);
    return e.entries(again(c, main, printed, e.rewritten()));
  }

  /** Runs a program rewritten to call {@link Tape}, which has to print the same as before, and gives what Tape wrote down. */
  static List<String> again(Runner.Compiled c, String main, String printed, String rewritten) throws Exception {
    Path work = Files.createTempDirectory("tape");
    try {
      JavaCompiler javac = ToolProvider.getSystemJavaCompiler();
      DiagnosticCollector<JavaFileObject> seen = new DiagnosticCollector<>();
      String tools = System.getProperty("java.class.path");
      try (StandardJavaFileManager files = javac.getStandardFileManager(seen, null, StandardCharsets.UTF_8)) {
        files.setLocationFromPaths(StandardLocation.CLASS_OUTPUT, List.of(work));
        if (!javac.getTask(null, files, seen, List.of("-cp", tools), null, List.of(new Runner.Source(c.unit(), rewritten))).call()) {
          throw new IllegalStateException(c.name() + " cannot be rewritten: " + seen.getDiagnostics() + "\n" + rewritten);
        }
      }
      Path log = work.resolve("tape.txt");
      String java = Path.of(System.getProperty("java.home"), "bin", "java").toString();
      Process process = new ProcessBuilder(java, "-Duser.language=en", "-Duser.country=US", "-Duser.timezone=UTC", "-Dstdout.encoding=UTF-8", "-Dlab.tape=" + log, "-cp", work + System.getProperty("path.separator") + tools, main)
          .redirectError(ProcessBuilder.Redirect.DISCARD)
          .start();
      process.getOutputStream().close();
      String out = new String(process.getInputStream().readAllBytes(), StandardCharsets.UTF_8).replace("\r\n", "\n");
      if (!process.waitFor(Runner.SECONDS, TimeUnit.SECONDS)) process.destroyForcibly();
      if (!out.equals(printed)) throw new IllegalStateException(c.name() + " prints something else when it is rewritten: " + out);
      return Files.exists(log) ? Files.readAllLines(log) : List.of();
    } finally {
      Runner.delete(work);
    }
  }

  /** The decisions, the loops and the jumps of a program, as JSON: which lines belong to what. */
  static String flow(Runner.Compiled c) throws Exception {
    return "[" + String.join(",", read(c).flow) + "]";
  }

  /** The switch expressions of a program: the line each one starts on, the line of its first case, and the lines of its last one. */
  static List<int[]> values(Runner.Compiled c) throws Exception {
    return read(c).values;
  }

  /** The loops of a program that make all their turns without leaving a line, by that line, with the kind of each one, in order. */
  static Map<Integer, List<String>> turns(Runner.Compiled c) throws Exception {
    return read(c).turns;
  }

  /** The enhanced for loops of a program that go over something that no variable has. */
  static List<Each> eaches(Runner.Compiled c) throws Exception {
    return c.source().matches("(?s).*\\bfor\\s*\\([^;)]*:.*") ? read(c).eaches : List.of();
  }

  /** A statement with no others inside that takes several lines: from which one to which, and the lines of the blocks and the classes written in it, which are statements of their own. */
  record Span(int from, int to, List<int[]> inner) {
    /** Whether both lines are of the statement itself. */
    boolean has(int a, int b) { return a >= from && a <= to && b >= from && b <= to && inner.stream().noneMatch(i -> a > i[0] && a < i[1] || b > i[0] && b < i[1]); }
  }

  /** The statements of a program that take several lines. */
  static List<Span> spans(Runner.Compiled c) throws Exception {
    JavacTask task = (JavacTask) ToolProvider.getSystemJavaCompiler().getTask(null, null, d -> { }, null, null, List.of(new Runner.Source(c.unit(), c.source())));
    CompilationUnitTree unit = task.parse().iterator().next();
    SourcePositions at = Trees.instance(task).getSourcePositions();
    LineMap lines = unit.getLineMap();
    List<Span> found = new ArrayList<>();
    new TreeScanner<Void, Void>() {
      @Override
      public Void scan(Tree t, Void none) {
        if (t instanceof ExpressionStatementTree || t instanceof VariableTree || t instanceof ReturnTree || t instanceof ThrowTree || t instanceof YieldTree) {
          int[] own = lines(t);
          List<int[]> inner = new ArrayList<>();
          new TreeScanner<Void, Void>() {
            @Override
            public Void scan(Tree in, Void none) {
              if (in instanceof BlockTree || in instanceof ClassTree) inner.add(lines(in));
              return super.scan(in, none);
            }
          }.scan(t, null);
          if (own[0] < own[1]) found.add(new Span(own[0], own[1], inner));
        }
        return super.scan(t, none);
      }

      private int[] lines(Tree t) { return new int[] {(int) lines.getLineNumber(at.getStartPosition(unit, t)), (int) lines.getLineNumber(Math.max(at.getStartPosition(unit, t), at.getEndPosition(unit, t) - 1))}; }
    }.scan(unit, null);
    return found;
  }

  /**
   * A return with a value inside a try that has something to do before the method ends, a finally or
   * its resources: its lines, what it returns, and the lines of the finally blocks that run first.
   */
  record Late(int from, int to, String text, List<int[]> last) {
    boolean has(int line) { return line >= from && line <= to; }

    /** Whether a line is of one of those finally blocks. */
    boolean ends(int line) { return last.stream().anyMatch(l -> line >= l[0] && line <= l[1]); }
  }

  /** The returns of a program whose value waits. */
  static List<Late> lates(Runner.Compiled c) throws Exception {
    if (!c.source().contains("try")) return List.of();
    JavacTask task = (JavacTask) ToolProvider.getSystemJavaCompiler().getTask(null, null, d -> { }, null, null, List.of(new Runner.Source(c.unit(), c.source())));
    CompilationUnitTree unit = task.parse().iterator().next();
    SourcePositions at = Trees.instance(task).getSourcePositions();
    LineMap lines = unit.getLineMap();
    List<Late> found = new ArrayList<>();
    new TreeScanner<Void, Void>() {
      /** The tries around that have something to do before the method ends. */
      private List<TryTree> around = new ArrayList<>();

      @Override
      public Void visitMethod(MethodTree tree, Void none) { return apart(() -> super.visitMethod(tree, none)); }

      @Override
      public Void visitLambdaExpression(LambdaExpressionTree tree, Void none) { return apart(() -> super.visitLambdaExpression(tree, none)); }

      private Void apart(Runnable inside) {
        List<TryTree> out = around;
        around = new ArrayList<>();
        inside.run();
        around = out;
        return null;
      }

      @Override
      public Void visitTry(TryTree tree, Void none) {
        scan(tree.getResources(), none);
        part(tree, tree.getBlock(), tree.getFinallyBlock() != null || !tree.getResources().isEmpty());
        for (var k : tree.getCatches()) part(tree, k.getBlock(), tree.getFinallyBlock() != null);
        return scan(tree.getFinallyBlock(), none);
      }

      private void part(TryTree tree, BlockTree block, boolean more) {
        if (more) around.add(tree);
        scan(block, null);
        if (more) around.remove(around.size() - 1);
      }

      @Override
      public Void visitReturn(ReturnTree tree, Void none) {
        if (tree.getExpression() != null && !around.isEmpty()) {
          String text = c.source().substring((int) at.getStartPosition(unit, tree.getExpression()), (int) at.getEndPosition(unit, tree.getExpression()));
          int[] own = lines(tree);
          found.add(new Late(own[0], own[1], text, around.stream().filter(t -> t.getFinallyBlock() != null).map(t -> lines(t.getFinallyBlock())).toList()));
        }
        return super.visitReturn(tree, none);
      }

      private int[] lines(Tree t) { return new int[] {(int) lines.getLineNumber(at.getStartPosition(unit, t)), (int) lines.getLineNumber(at.getEndPosition(unit, t) - 1)}; }
    }.scan(unit, null);
    return found;
  }

  private static Evaluator read(Runner.Compiled c) throws Exception {
    JavacTask task = (JavacTask) ToolProvider.getSystemJavaCompiler().getTask(null, null, d -> { }, null, null, List.of(new Runner.Source(c.unit(), c.source())));
    CompilationUnitTree unit = task.parse().iterator().next();
    task.analyze();
    Evaluator e = new Evaluator(task, unit, c.source());
    e.scan(unit, null);
    return e;
  }

  // ---------------------------------------------------------------- the expressions of a program

  @Override
  public Void visitVariable(VariableTree tree, Void none) {
    // A field gets its value when its class or its object starts, not in a line of a method.
    if (getCurrentPath().getParentPath().getLeaf() instanceof ClassTree) return null;
    ExpressionTree value = tree.getInitializer();
    boolean constant = tree.getModifiers().getFlags().contains(Modifier.FINAL);
    if (value != null && !constant) root(value, tree.getName().toString(), type(trees.getTypeMirror(getCurrentPath())));
    return null;
  }

  @Override
  public Void visitExpressionStatement(ExpressionStatementTree tree, Void none) {
    root(tree.getExpression(), null, null);
    return null;
  }

  @Override
  public Void visitReturn(ReturnTree tree, Void none) {
    if (tree.getExpression() != null) root(tree.getExpression(), null, null);
    return null;
  }

  @Override
  public Void visitYield(YieldTree tree, Void none) {
    root(tree.getValue(), null, null);
    return null;
  }

  @Override
  public Void visitIf(IfTree tree, Void none) {
    ExpressionTree test = bare(tree.getCondition());
    root(test, null, null);
    StatementTree no = tree.getElseStatement();
    flow.add("{\"kind\":\"if\",\"line\":" + line(tree) + ",\"test\":" + quoted(test) + ",\"yes\":" + inside(tree.getThenStatement()) + (no == null ? "" : ",\"no\":" + inside(no)) + "}");
    scan(tree.getThenStatement(), none);
    if (no != null) scan(no, none);
    return null;
  }

  @Override
  public Void visitSwitch(SwitchTree tree, Void none) {
    decision(tree, bare(tree.getExpression()), tree.getCases(), false);
    return null;
  }

  @Override
  public Void visitSwitchExpression(SwitchExpressionTree tree, Void none) {
    decision(tree, bare(tree.getExpression()), tree.getCases(), true);
    return null;
  }

  private void decision(Tree tree, ExpressionTree test, List<? extends CaseTree> cases, boolean value) {
    root(test, null, null);
    StringBuilder b = new StringBuilder("{\"kind\":\"switch\",\"line\":" + line(tree) + ",\"end\":" + end(tree) + ",\"value\":" + value + ",\"test\":" + quoted(test) + ",\"cases\":[");
    boolean first = true;
    for (CaseTree one : cases) {
      List<String> names = new ArrayList<>();
      one.getLabels().forEach(l -> names.add(text(l)));
      int to = one.getCaseKind() == CaseTree.CaseKind.RULE ? end(one) : one.getStatements().isEmpty() ? line(one) : end(one.getStatements().get(one.getStatements().size() - 1));
      b.append(first ? "" : ",").append("{\"label\":").append(Runner.quote(String.join(", ", names))).append(",\"line\":").append(line(one)).append(",\"to\":").append(to).append('}');
      first = false;
    }
    if (value) values.add(new int[] {line(tree), line(cases.get(0)), line(cases.get(cases.size() - 1)), end(cases.get(cases.size() - 1))});
    flow.add(b.append("],\"arrow\":").append(!cases.isEmpty() && cases.get(0).getCaseKind() == CaseTree.CaseKind.RULE).append('}').toString());
    targets.push(new int[] {line(tree), 0});
    for (CaseTree one : cases) {
      if (one.getBody() instanceof ExpressionTree e) root(e, null, null);
      else if (one.getBody() != null) scan(one.getBody(), null);
      else scan(one.getStatements(), null);
    }
    targets.pop();
  }

  @Override
  public Void visitLabeledStatement(LabeledStatementTree tree, Void none) {
    labels.put(tree.getStatement(), tree.getLabel().toString());
    named.put(tree.getLabel().toString(), line(tree.getStatement()));
    return scan(tree.getStatement(), none);
  }

  @Override
  public Void visitForLoop(ForLoopTree tree, Void none) {
    TreeSet<String> names = new TreeSet<>();
    for (StatementTree s : tree.getInitializer()) if (s instanceof VariableTree v) names.add(v.getName().toString());
    loop(tree, "for", names, tree.getCondition(), tree.getStatement(), () -> {
      scan(tree.getInitializer(), none);
      if (tree.getCondition() != null) root(tree.getCondition(), null, null);
      scan(tree.getUpdate(), none);
    });
    return null;
  }

  @Override
  public Void visitEnhancedForLoop(EnhancedForLoopTree tree, Void none) {
    if (!variable(path(bare(tree.getExpression())))) {
      String method = "";
      for (TreePath p = getCurrentPath(); p != null && method.isEmpty(); p = p.getParentPath()) if (p.getLeaf() instanceof MethodTree m) method = m.getName().toString();
      eaches.add(new Each(line(tree), end(tree), tree.getVariable().getName().toString(), method));
    }
    loop(tree, "each", List.of(tree.getVariable().getName().toString()), null, tree.getStatement(), () -> { });
    return null;
  }

  @Override
  public Void visitWhileLoop(WhileLoopTree tree, Void none) {
    ExpressionTree test = bare(tree.getCondition());
    loop(tree, "while", variables(test), test, tree.getStatement(), () -> root(test, null, null));
    return null;
  }

  @Override
  public Void visitDoWhileLoop(DoWhileLoopTree tree, Void none) {
    ExpressionTree test = bare(tree.getCondition());
    loop(tree, "do", variables(test), test, tree.getStatement(), () -> root(test, null, null));
    return null;
  }

  private void loop(Tree tree, String kind, Iterable<String> names, ExpressionTree test, StatementTree body, Runnable head) {
    List<String> quoted = new ArrayList<>();
    names.forEach(n -> quoted.add(Runner.quote(n)));
    String label = labels.get(tree);
    // A body with nothing in it is on no line of its own: the turns are the ones of the line of the loop.
    String in = empty(body) ? "[" + line(tree) + "," + end(tree) + "]" : inside(body);
    flow.add("{\"kind\":\"" + kind + "\",\"line\":" + line(tree) + ",\"end\":" + end(tree) + (label == null ? "" : ",\"label\":" + Runner.quote(label)) + ",\"vars\":[" + String.join(",", quoted) + "]" + (test == null ? "" : ",\"test\":" + quoted(test) + ",\"at\":" + line(test)) + ",\"body\":" + in + "}");
    int line = turning(tree, test, body);
    if (line > 0) {
      turns.computeIfAbsent(line, k -> new ArrayList<>()).add(kind);
      if (test == null) before.computeIfAbsent(from(body), k -> new StringBuilder()).append("{ course.lab.Tape.turn(").append(line).append("); ");
      else before.computeIfAbsent(from(test), k -> new StringBuilder()).append("course.lab.Tape.again(").append(line).append(", ");
    }
    head.run();
    if (line > 0 && test != null) after.computeIfAbsent(to(test), k -> new StringBuilder()).append(')');
    targets.push(new int[] {line(tree), 1});
    scan(body, null);
    targets.pop();
    if (line > 0 && test == null) after.computeIfAbsent(to(body), k -> new StringBuilder()).append(" }");
  }

  private static boolean empty(StatementTree s) { return s instanceof EmptyStatementTree || s instanceof BlockTree b && b.getStatements().stream().allMatch(Evaluator::empty); }

  /** The line where a loop makes all its turns, or 0 when it goes through others. One that has another loop or a jump in that line is left out, and so is one with no test: what each of its turns did cannot be told apart. */
  private int turning(Tree tree, ExpressionTree test, StatementTree body) {
    List<Tree> code = new ArrayList<>();
    if (tree instanceof ForLoopTree f) {
      code.addAll(f.getInitializer());
      code.addAll(f.getUpdate());
    }
    if (tree instanceof EnhancedForLoopTree f) code.add(f.getExpression());
    else if (test == null || !decides(test)) return 0;
    if (test != null) code.add(test);
    if (!empty(body)) code.add(body);
    int line = tree instanceof DoWhileLoopTree && empty(body) ? line(test) : line(tree);
    if (code.stream().anyMatch(t -> line(t) != line || end(t) != line)) return 0;
    for (TreePath p = path(tree).getParentPath(); p != null; p = p.getParentPath()) if (loops(p.getLeaf()) && line(p.getLeaf()) == line) return 0;
    boolean[] more = {false};
    new TreeScanner<Void, Void>() {
      @Override
      public Void scan(Tree t, Void none) {
        if (t instanceof LambdaExpressionTree || t instanceof ClassTree) return null;
        more[0] |= loops(t) || t instanceof BreakTree || t instanceof ContinueTree;
        return super.scan(t, none);
      }
    }.scan(body, null);
    return more[0] ? 0 : line;
  }

  private static boolean loops(Tree t) { return t instanceof ForLoopTree || t instanceof EnhancedForLoopTree || t instanceof WhileLoopTree || t instanceof DoWhileLoopTree; }

  /** Whether a test can give one thing or the other: it reads a variable or calls a method. */
  private boolean decides(ExpressionTree test) {
    boolean[] calls = {false};
    new TreeScanner<Void, Void>() {
      @Override
      public Void visitMethodInvocation(MethodInvocationTree t, Void none) {
        calls[0] = true;
        return null;
      }
    }.scan(test, null);
    return calls[0] || !variables(test).isEmpty();
  }

  private List<String> variables(ExpressionTree test) {
    TreeSet<String> names = new TreeSet<>();
    new TreePathScanner<Void, Void>() {
      @Override
      public Void visitIdentifier(IdentifierTree tree, Void none) {
        if (variable(getCurrentPath())) names.add(tree.getName().toString());
        return null;
      }
    }.scan(path(test), null);
    return List.copyOf(names);
  }

  @Override
  public Void visitBreak(BreakTree tree, Void none) {
    jump("break", tree, tree.getLabel() == null ? targets.isEmpty() ? 0 : targets.peek()[0] : named.get(tree.getLabel().toString()));
    return null;
  }

  @Override
  public Void visitContinue(ContinueTree tree, Void none) {
    int to = 0;
    for (int[] t : targets) if (to == 0 && t[1] == 1) to = t[0];
    jump("continue", tree, tree.getLabel() == null ? to : named.get(tree.getLabel().toString()));
    return null;
  }

  private void jump(String kind, Tree tree, int to) {
    flow.add("{\"kind\":\"" + kind + "\",\"line\":" + line(tree) + ",\"to\":" + to + "}");
  }

  @Override
  public Void visitLambdaExpression(LambdaExpressionTree tree, Void none) {
    return null;
  }

  // ---------------------------------------------------------------- the parts of an expression

  /** An expression that stands on its own. What a call to print receives is one, and so is each argument of a call that returns nothing. */
  private void root(ExpressionTree tree, String name, String into) {
    ExpressionTree e = bare(tree);
    if (e instanceof LiteralTree || e instanceof LambdaExpressionTree) return;
    if (e instanceof SwitchExpressionTree) {
      scan(path(e), null);
      return;
    }
    if (e instanceof NewClassTree made) {
      made.getArguments().forEach(a -> root(a, null, null));
      return;
    }
    if (e instanceof MethodInvocationTree call && trees.getTypeMirror(path(e)).getKind() == TypeKind.VOID) {
      call.getArguments().forEach(a -> root(a, null, null));
      return;
    }
    Root r = new Root();
    r.line = line(e);
    r.start = from(e);
    r.text = text(e).replaceAll("\\s*\n\\s*", " ");
    r.name = name;
    r.into = into;
    r.type = type(trees.getTypeMirror(path(e)));
    if (r.text.length() != to(e) - from(e)) return;
    roots.add(r);
    r.last = part(e, roots.size() - 1, from(e), to(e), into);
    if (r.last < 0) roots.remove(roots.size() - 1);
  }

  /** Numbers one part and the ones inside it, and leaves the calls to Tape around them; -1 when there is nothing to see in it. */
  private int part(ExpressionTree tree, int root, int from, int to, String target) {
    TreePath path = path(tree);
    String type = type(trees.getTypeMirror(path));
    if (tree instanceof ParenthesizedTree p) return part(p.getExpression(), root, from, to, target);
    if (tree instanceof LiteralTree || (tree instanceof UnaryTree u && u.getExpression() instanceof LiteralTree && tree.getKind() == Tree.Kind.UNARY_MINUS)) return -1;
    if (tree instanceof IdentifierTree) return variable(path) ? wrap(tree, new Part(root, from, to, "read", type, List.of(), null, -1, null, List.of()), null, target, () -> -1) : -1;
    if (tree instanceof MemberSelectTree select) {
      Element e = trees.getElement(path);
      if (e == null || !e.getKind().isField()) return -1;
      if (select.getExpression() instanceof MethodInvocationTree on) part(on, root, from(on), to(on), null);
      return wrap(tree, new Part(root, from, to, "read", type, List.of(), null, -1, null, List.of()), null, target, () -> -1);
    }
    if (tree instanceof ArrayAccessTree a) {
      return wrap(tree, new Part(root, from, to, "read", type, List.of(), null, -1, null, List.of()), null, target, () -> part(a.getIndex(), root, from(a.getIndex()), to(a.getIndex()), null));
    }
    if (tree instanceof BinaryTree b) {
      boolean cuts = tree.getKind() == Tree.Kind.CONDITIONAL_AND || tree.getKind() == Tree.Kind.CONDITIONAL_OR;
      ExpressionTree l = b.getLeftOperand(), r = b.getRightOperand();
      Part p = new Part(root, from, to, cuts ? tree.getKind() == Tree.Kind.CONDITIONAL_AND ? "and" : "or" : "op", type, List.of(typeOf(l), typeOf(r)), null, -1, cuts ? span(l) : null, cuts ? List.of(new int[] {to(l), to(r)}) : List.of());
      return wrap(tree, p, null, target, () -> {
        part(l, root, from(l), to(l), null);
        return part(r, root, from(r), to(r), null);
      });
    }
    if (tree instanceof UnaryTree u) {
      ExpressionTree x = u.getExpression();
      boolean moves = switch (tree.getKind()) {
        case PREFIX_INCREMENT, PREFIX_DECREMENT, POSTFIX_INCREMENT, POSTFIX_DECREMENT -> true;
        default -> false;
      };
      return wrap(tree, new Part(root, from, to, moves ? "step" : "op", type, List.of(typeOf(x)), moves ? text(x) : null, -1, null, List.of()), moves ? x : null, target, () -> moves ? -1 : part(x, root, from(x), to(x), null));
    }
    if (tree instanceof CompoundAssignmentTree a) {
      ExpressionTree x = a.getVariable(), y = a.getExpression();
      return wrap(tree, new Part(root, from, to, "join", type, List.of(typeOf(x), typeOf(y)), text(x), -1, null, List.of()), x, target, () -> part(y, root, from(y), to(y), null));
    }
    if (tree instanceof AssignmentTree a) {
      ExpressionTree x = a.getVariable(), y = a.getExpression();
      return wrap(tree, new Part(root, from, to, "store", type, List.of(typeOf(y)), text(x), -1, null, List.of()), x, target, () -> part(y, root, from(y), to(y), typeOf(x)));
    }
    if (tree instanceof TypeCastTree c) {
      ExpressionTree x = c.getExpression();
      return wrap(tree, new Part(root, from, to, "cast", type, List.of(typeOf(x)), null, -1, null, List.of()), null, target, () -> part(x, root, from(x), to(x), null));
    }
    if (tree instanceof ConditionalExpressionTree c) {
      ExpressionTree q = c.getCondition(), y = c.getTrueExpression(), n = c.getFalseExpression();
      Part p = new Part(root, from, to, "choice", type, List.of(typeOf(y), typeOf(n)), null, -1, span(q), List.of(new int[] {to(y), to(n)}, new int[] {to(q), from(n)}));
      return wrap(tree, p, null, target, () -> {
        part(q, root, from(q), to(q), null);
        part(y, root, from(y), to(y), null);
        return part(n, root, from(n), to(n), null);
      });
    }
    if (tree instanceof MethodInvocationTree m) {
      List<String> of = new ArrayList<>();
      m.getArguments().forEach(a -> of.add(typeOf(a)));
      int number = parts.size();
      return wrap(tree, new Part(root, from, to, "call", type, of, null, -1, null, List.of()), null, target, () -> {
        if (m.getMethodSelect() instanceof MemberSelectTree select) {
          ExpressionTree on = select.getExpression();
          int k = on instanceof IdentifierTree && !variable(path(on)) ? -1 : part(on, root, from(on), to(on), null);
          Part p = parts.get(number);
          parts.set(number, new Part(p.root, p.from, p.to, p.kind, p.type, p.of, p.target, k, null, List.of()));
        }
        m.getArguments().forEach(a -> part(a, root, from(a), to(a), null));
        return -1;
      });
    }
    return -1;
  }

  private int wrap(ExpressionTree tree, Part part, ExpressionTree now, String target, IntSupplier inner) {
    int id = parts.size();
    parts.add(part);
    // Passed through Tape an int is no constant any more: where the language narrowed it by itself, a cast does.
    boolean narrow = target != null && List.of("byte", "short", "char").contains(target) && !target.equals(part.type) && part.type.equals("int");
    before.computeIfAbsent(from(tree), k -> new StringBuilder()).append(narrow ? "(" + target + ") " : "").append("course.lab.Tape.").append(now == null ? "v(" : "w(").append(id).append(", ");
    inner.getAsInt();
    after.computeIfAbsent(to(tree), k -> new StringBuilder()).append(now == null ? "" : ", " + text(now)).append(')');
    return id;
  }

  private String rewritten() {
    StringBuilder b = new StringBuilder();
    for (int i = 0; i <= source.length(); i++) {
      if (after.containsKey(i)) b.append(after.get(i));
      if (before.containsKey(i)) b.append(before.get(i));
      if (i < source.length()) b.append(source.charAt(i));
    }
    return b.toString();
  }

  // ---------------------------------------------------------------- what the run wrote down

  /** The text of an expression while its parts turn into values: pieces of the source, and values in their place. */
  private static final class Reduced {
    private record Piece(int from, int to, String text) {}

    private final List<Piece> pieces = new ArrayList<>();

    Reduced(String text) {
      for (int i = 0; i < text.length(); i++) pieces.add(new Piece(i, i + 1, text.substring(i, i + 1)));
    }

    void put(int from, int to, String value) {
      int at = 0;
      while (at < pieces.size() && pieces.get(at).from < from) at++;
      while (at < pieces.size() && pieces.get(at).to <= to) pieces.remove(at);
      pieces.add(at, new Piece(from, to, value));
    }

    /** Where a part of the source is now. */
    int[] at(int from, int to) {
      int start = 0, size = 0;
      for (Piece p : pieces) {
        if (p.to <= from) start += p.text.length();
        else if (p.from < to) size += p.text.length();
      }
      return new int[] {start, start + size};
    }

    @Override
    public String toString() {
      StringBuilder b = new StringBuilder();
      pieces.forEach(p -> b.append(p.text));
      return b.toString();
    }
  }

  private List<Entry> entries(List<String> log) {
    List<Entry> done = new ArrayList<>();
    Map<Integer, List<String[]>> open = new LinkedHashMap<>();
    for (String text : log) {
      String[] f = text.split(" ");
      if (f[0].equals("t")) {
        done.add(new Entry(-1, Integer.parseInt(f[1]), null));
        continue;
      }
      for (int i = 1; i < f.length; i++) f[i] = URLDecoder.decode(f[i], StandardCharsets.UTF_8);
      int id = Integer.parseInt(f[0]), root = parts.get(id).root;
      open.computeIfAbsent(root, k -> new ArrayList<>()).add(f);
      if (id == roots.get(root).last) done.add(entry(root, open.remove(root)));
    }
    // An expression an exception cut: what it got to evaluate.
    open.forEach((root, notes) -> done.add(entry(root, notes)));
    return done;
  }

  private Entry entry(int number, List<String[]> notes) {
    Root root = roots.get(number);
    StringBuilder b = new StringBuilder("{\"text\":").append(Runner.quote(root.text));
    if (root.into != null) b.append(",\"into\":[").append(Runner.quote(root.into)).append(',').append(Runner.quote(root.name)).append(',').append(Runner.quote(root.type)).append(']');
    b.append(",\"rows\":[");
    Reduced now = new Reduced(root.text);
    Map<Integer, String> values = new LinkedHashMap<>();
    boolean first = true;
    for (String[] note : notes) {
      int id = Integer.parseInt(note[0]);
      Part p = parts.get(id);
      int from = p.from - root.start, to = p.to - root.start;
      String was = now.toString(), skip = "";
      // What && , || and ?: leave without evaluating, once their left side is known.
      if (p.left != null) {
        int[] l = now.at(p.left[0] - root.start, p.left[1] - root.start);
        boolean yes = was.substring(l[0], l[1]).contains("true");
        int[] off = p.kind.equals("choice") ? p.right.get(yes ? 0 : 1) : yes == p.kind.equals("or") ? p.right.get(0) : null;
        if (off != null) {
          int[] s = now.at(off[0] - root.start, off[1] - root.start);
          skip = ",\"skip\":[" + s[0] + "," + s[1] + "]";
        }
      }
      now.put(from, to, note[1]);
      values.put(id, note[1]);
      int[] at = now.at(from, to);
      b.append(first ? "" : ",").append("{\"text\":").append(Runner.quote(now.toString())).append(",\"at\":[").append(at[0]).append(',').append(at[1]).append("],\"kind\":\"").append(p.kind).append("\",\"type\":").append(Runner.quote(p.type)).append(",\"value\":").append(Runner.quote(note[1]));
      if (!p.of.isEmpty()) {
        List<String> of = new ArrayList<>();
        p.of.forEach(t -> of.add(Runner.quote(t)));
        b.append(",\"of\":[").append(String.join(",", of)).append(']');
      }
      if (p.on >= 0 && values.containsKey(p.on)) b.append(",\"on\":").append(Runner.quote(values.get(p.on)));
      if (note.length > 2) b.append(",\"now\":[").append(Runner.quote(p.target)).append(',').append(Runner.quote(note[2])).append(']');
      b.append(skip).append('}');
      first = false;
    }
    return new Entry(number, root.line, b.append("]}").toString());
  }

  // ---------------------------------------------------------------- places, texts and types

  private static ExpressionTree bare(ExpressionTree tree) {
    ExpressionTree e = tree;
    while (e instanceof ParenthesizedTree p) e = p.getExpression();
    return e;
  }

  private TreePath path(Tree tree) { return trees.getPath(unit, tree); }

  private int from(Tree tree) { return (int) positions.getStartPosition(unit, tree); }

  private int to(Tree tree) { return (int) positions.getEndPosition(unit, tree); }

  private int[] span(Tree tree) { return new int[] {from(tree), to(tree)}; }

  private int line(Tree tree) { return (int) lines.getLineNumber(from(tree)); }

  private int end(Tree tree) { return (int) lines.getLineNumber(to(tree) - 1); }

  private String text(Tree tree) { return source.substring(from(tree), to(tree)); }

  private String quoted(Tree tree) { return Runner.quote(text(tree)); }

  /** The lines of a statement, without the ones of its braces. */
  private String inside(StatementTree s) {
    if (!(s instanceof BlockTree b) || b.getStatements().isEmpty()) return "[" + line(s) + "," + end(s) + "]";
    List<? extends StatementTree> in = b.getStatements();
    return "[" + line(in.get(0)) + "," + end(in.get(in.size() - 1)) + "]";
  }

  private boolean variable(TreePath path) {
    Element e = trees.getElement(path);
    return e != null && (e.getKind().isField() || e.getKind() == ElementKind.LOCAL_VARIABLE || e.getKind() == ElementKind.PARAMETER);
  }

  private String typeOf(ExpressionTree tree) { return type(trees.getTypeMirror(path(tree))); }

  private static String type(TypeMirror type) { return type == null ? "" : Tracer.simple(type.toString()); }
}

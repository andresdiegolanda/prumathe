package course.lab;

import com.sun.source.tree.CatchTree;
import com.sun.source.tree.CompilationUnitTree;
import com.sun.source.tree.ExpressionTree;
import com.sun.source.tree.IdentifierTree;
import com.sun.source.tree.LambdaExpressionTree;
import com.sun.source.tree.LineMap;
import com.sun.source.tree.LiteralTree;
import com.sun.source.tree.MemberReferenceTree;
import com.sun.source.tree.MemberSelectTree;
import com.sun.source.tree.MethodInvocationTree;
import com.sun.source.tree.MethodTree;
import com.sun.source.tree.NewClassTree;
import com.sun.source.tree.ReturnTree;
import com.sun.source.tree.ThrowTree;
import com.sun.source.tree.Tree;
import com.sun.source.tree.TryTree;
import com.sun.source.tree.UnionTypeTree;
import com.sun.source.tree.VariableTree;
import com.sun.source.util.JavacTask;
import com.sun.source.util.SourcePositions;
import com.sun.source.util.TreePath;
import com.sun.source.util.TreePathScanner;
import com.sun.source.util.Trees;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import javax.lang.model.element.Element;
import javax.lang.model.element.ElementKind;
import javax.lang.model.element.ExecutableElement;
import javax.lang.model.element.Modifier;
import javax.lang.model.element.TypeElement;
import javax.lang.model.element.VariableElement;
import javax.lang.model.type.DeclaredType;
import javax.lang.model.type.ExecutableType;
import javax.lang.model.type.TypeKind;
import javax.lang.model.type.TypeMirror;
import javax.lang.model.util.ElementFilter;
import javax.lang.model.util.Elements;
import javax.lang.model.util.Types;
import javax.tools.ToolProvider;

/**
 * What the compiler of the JDK knows of the code that runs only sometimes, or later, for a
 * recording: it is there even when the program does not compile.
 *
 * <p>tries, each try with its blocks, its resources, what each catch accepts and the values its
 * return statements name; a resource says when the close() of its type is of the JDK, whose
 * methods are not recorded. risks, each throw and each call that declares an exception: the class of
 * the exception with the ones above it, whether it is checked, and who answers for it, a catch or
 * the throws of its method. functions, each lambda and each method reference: the interface it is
 * for, what goes in and what comes out, what it captures, and which of its parts fit. joins, each
 * function made from two others, with the one that runs first and whether what it gives fits the
 * second. logs, each message for a Logger, with its level.
 */
final class Bodies extends TreePathScanner<Void, Void> {
  /** What a recording can bring of this. */
  static final List<String> KINDS = List.of("tries", "risks", "functions", "joins", "logs");

  /** One lambda or method reference, for the recorder: it looks for its object when its line runs. */
  record Function(int line, String target, List<String> captures, String text) {}

  private static final Set<String> LEVELS = Set.of("severe", "warning", "info", "config", "fine", "finer", "finest");
  private static final Set<ElementKind> LOCALS = Set.of(ElementKind.LOCAL_VARIABLE, ElementKind.PARAMETER, ElementKind.EXCEPTION_PARAMETER, ElementKind.RESOURCE_VARIABLE, ElementKind.BINDING_VARIABLE);

  private final Map<String, List<String>> found = new LinkedHashMap<>();
  private final List<Function> functions = new ArrayList<>();
  private final List<Runner.Problem> errors;
  private final Trees trees;
  private final SourcePositions positions;
  private final CompilationUnitTree unit;
  private final LineMap lines;
  private final String source;
  private final Types types;
  private final Elements elements;

  private Bodies(JavacTask task, CompilationUnitTree unit, Runner.Compiled c) {
    this.trees = Trees.instance(task);
    this.positions = trees.getSourcePositions();
    this.unit = unit;
    this.lines = unit.getLineMap();
    this.source = c.source();
    this.errors = c.errors();
    this.types = task.getTypes();
    this.elements = task.getElements();
    KINDS.forEach(kind -> found.put(kind, new ArrayList<>()));
  }

  /** What was asked for, as the fields of a JSON object, each one after a comma. */
  static String json(Runner.Compiled c, Set<String> more) throws Exception {
    if (KINDS.stream().noneMatch(more::contains)) return "";
    Bodies one = read(c);
    StringBuilder b = new StringBuilder();
    for (String kind : KINDS) if (more.contains(kind)) b.append(",\"").append(kind).append("\":[").append(String.join(",", one.found.get(kind))).append(']');
    return b.toString();
  }

  static List<Function> functions(Runner.Compiled c) throws Exception { return read(c).functions; }

  private static Bodies read(Runner.Compiled c) throws Exception {
    JavacTask task = (JavacTask) ToolProvider.getSystemJavaCompiler().getTask(null, null, d -> { }, null, null, List.of(new Runner.Source(c.unit(), c.source())));
    CompilationUnitTree unit = task.parse().iterator().next();
    task.analyze();
    Bodies one = new Bodies(task, unit, c);
    one.scan(unit, null);
    return one;
  }

  // ---------------------------------------------------------------- try, and what it answers for

  @Override
  public Void visitTry(TryTree tree, Void none) {
    List<String> resources = new ArrayList<>(), catches = new ArrayList<>(), returns = new ArrayList<>();
    for (Tree r : tree.getResources()) {
      String name = r instanceof VariableTree v ? v.getName().toString() : text(r).replaceFirst("\\s*;$", "");
      TypeMirror type = r instanceof VariableTree v ? typeOf(v.getType()) : typeOf(r);
      resources.add("{\"name\":" + quote(name) + ",\"type\":" + quote(shown(type)) + ",\"line\":" + line(r) + ",\"here\":" + (r instanceof VariableTree) + (outside(type) ? ",\"jdk\":true" : "") + "}");
      risk(r, "close", "close()", closing(type));
    }
    for (CatchTree k : tree.getCatches()) {
      catches.add("{\"types\":[" + alternatives(k).stream().map(t -> quote(shown(t))).collect(Collectors.joining(",")) + "],\"above\":[" + alternatives(k).stream().map(t -> "[" + above(t).stream().map(Bodies::quote).collect(Collectors.joining(",")) + "]").collect(Collectors.joining(",")) + "],\"name\":" + quote(k.getParameter().getName().toString()) + ",\"line\":" + line(k) + ",\"to\":" + last(k) + "}");
    }
    new TreePathScanner<Void, Void>() {
      @Override
      public Void visitReturn(ReturnTree r, Void none) {
        if (r.getExpression() != null) returns.add("{\"line\":" + line(r) + ",\"text\":" + quote(text(r.getExpression())) + "}");
        return null;
      }

      @Override
      public Void visitLambdaExpression(LambdaExpressionTree l, Void none) { return null; }
    }.scan(getCurrentPath(), null);
    String end = tree.getFinallyBlock() == null ? "null" : "[" + line(tree.getFinallyBlock()) + "," + last(tree.getFinallyBlock()) + "]";
    add("tries", "{\"line\":" + line(tree) + ",\"body\":[" + line(tree.getBlock()) + "," + last(tree.getBlock()) + "],\"resources\":[" + String.join(",", resources) + "],\"catches\":[" + String.join(",", catches) + "],\"finally\":" + end + ",\"returns\":[" + String.join(",", returns) + "],\"in\":" + quote(method()) + "}");
    return super.visitTry(tree, none);
  }

  /** The types a catch accepts: one, or the ones a multi-catch joins with |. */
  private List<TypeMirror> alternatives(CatchTree k) {
    Tree type = k.getParameter().getType();
    TreePath at = new TreePath(new TreePath(getCurrentPath(), k), k.getParameter());
    if (type instanceof UnionTypeTree u) return u.getTypeAlternatives().stream().map(t -> trees.getTypeMirror(new TreePath(new TreePath(at, u), t))).toList();
    return List.of(trees.getTypeMirror(new TreePath(at, type)));
  }

  /** The close method of a resource, or null when it has none. */
  private ExecutableElement close(TypeMirror type) {
    if (!(type instanceof DeclaredType d) || !(d.asElement() instanceof TypeElement e)) return null;
    return ElementFilter.methodsIn(elements.getAllMembers(e)).stream().filter(m -> m.getSimpleName().contentEquals("close") && m.getParameters().isEmpty()).findFirst().orElse(null);
  }

  /** What the close method of a resource declares. */
  private List<? extends TypeMirror> closing(TypeMirror type) { return close(type) == null ? List.of() : close(type).getThrownTypes(); }

  /** Whether the close method that the declared type of a resource has is not of the program. */
  private boolean outside(TypeMirror type) { return close(type) != null && trees.getPath(close(type)) == null; }

  @Override
  public Void visitThrow(ThrowTree tree, Void none) {
    TypeMirror type = typeOf(tree.getExpression());
    if (type != null && type.getKind() == TypeKind.DECLARED) risk(tree, "throw", text(tree), List.of(type));
    return super.visitThrow(tree, none);
  }

  @Override
  public Void visitNewClass(NewClassTree tree, Void none) {
    if (trees.getElement(getCurrentPath()) instanceof ExecutableElement e) risk(tree, "call", text(tree), e.getThrownTypes());
    return super.visitNewClass(tree, none);
  }

  /** One line that can throw: the exception, and who answers for it. */
  private void risk(Tree tree, String what, String said, List<? extends TypeMirror> thrown) {
    for (TypeMirror t : thrown) {
      // An unchecked exception in a throws clause is a note for the reader: nobody has to answer for it.
      if (!what.equals("throw") && !checked(t)) continue;
      Answer a = answer(what.equals("throw") || tree == getCurrentPath().getLeaf() ? getCurrentPath() : new TreePath(getCurrentPath(), tree), t);
      add("risks", "{\"line\":" + line(tree) + ",\"text\":" + quote(said) + ",\"what\":\"" + what + "\",\"type\":" + quote(shown(t)) + ",\"chain\":[" + above(t).stream().map(Bodies::quote).collect(Collectors.joining(",")) + "],\"checked\":" + checked(t) + ",\"in\":" + quote(a.in()) + ",\"at\":" + a.at() + ",\"catch\":" + a.caught() + ",\"declared\":" + a.declared() + "}");
    }
  }

  /** Who answers for an exception: the line of a catch, or 0; whether its method declares it; and the method, with its line. */
  private record Answer(long caught, boolean declared, String in, long at) {}

  private Answer answer(TreePath from, TypeMirror thrown) {
    long caught = 0;
    for (TreePath p = from; p.getParentPath() != null; p = p.getParentPath()) {
      Tree up = p.getParentPath().getLeaf();
      if (up instanceof TryTree t && caught == 0 && (t.getBlock() == p.getLeaf() || t.getResources().contains(p.getLeaf()))) {
        for (CatchTree k : t.getCatches()) {
          TreePath at = new TreePath(new TreePath(p.getParentPath(), k), k.getParameter());
          Tree type = k.getParameter().getType();
          List<TypeMirror> list = type instanceof UnionTypeTree u ? u.getTypeAlternatives().stream().map(x -> trees.getTypeMirror(new TreePath(new TreePath(at, u), x))).toList() : List.of(trees.getTypeMirror(new TreePath(at, type)));
          if (caught == 0 && list.stream().anyMatch(x -> types.isSubtype(thrown, x))) caught = line(k);
        }
      }
      if (up instanceof LambdaExpressionTree l) {
        ExecutableType shape = shape(target(p.getParentPath()));
        return new Answer(caught, shape != null && shape.getThrownTypes().stream().anyMatch(x -> types.isSubtype(thrown, x)), "lambda", line(l));
      }
      if (up instanceof MethodTree m && trees.getElement(p.getParentPath()) instanceof ExecutableElement e) {
        return new Answer(caught, e.getThrownTypes().stream().anyMatch(x -> types.isSubtype(thrown, x)), e.getKind() == ElementKind.CONSTRUCTOR ? "new " + e.getEnclosingElement().getSimpleName() : e.getSimpleName().toString(), m.getReturnType() == null ? line(m) : line(m.getReturnType()));
      }
    }
    return new Answer(caught, false, "", 0);
  }

  /** A class and the ones it extends, up to Throwable. */
  private List<String> above(TypeMirror type) {
    List<String> names = new ArrayList<>();
    for (TypeMirror t = type; t instanceof DeclaredType d && d.asElement() instanceof TypeElement e && !e.getQualifiedName().contentEquals("java.lang.Object"); t = e.getSuperclass()) names.add(shown(t));
    return names;
  }

  private boolean checked(TypeMirror t) {
    return !types.isSubtype(t, elements.getTypeElement("java.lang.RuntimeException").asType()) && !types.isSubtype(t, elements.getTypeElement("java.lang.Error").asType());
  }

  // ---------------------------------------------------------------- lambdas and method references

  @Override
  public Void visitLambdaExpression(LambdaExpressionTree tree, Void none) {
    TypeMirror target = target(getCurrentPath());
    ExecutableType shape = shape(target);
    List<String> params = new ArrayList<>(), explicit = new ArrayList<>();
    boolean in = shape != null && shape.getParameterTypes().size() == tree.getParameters().size();
    for (int i = 0; i < tree.getParameters().size(); i++) {
      VariableTree v = tree.getParameters().get(i);
      int from = (int) positions.getStartPosition(unit, v), to = (int) positions.getEndPosition(unit, v);
      String written = source.substring(from, to), type = written.replaceAll("\\s*\\w+$", "");
      params.add(quote(v.getName().toString()));
      explicit.add(quote(type.equals("var") ? "" : type));
      if (in && !type.isEmpty() && !type.equals("var") && !type.equals(shown(shape.getParameterTypes().get(i)))) in = false;
    }
    Set<String> captures = captured(tree);
    boolean quiet = true;
    TypeMirror gives = tree.getBodyKind() == LambdaExpressionTree.BodyKind.EXPRESSION ? trees.getTypeMirror(new TreePath(getCurrentPath(), tree.getBody())) : null;
    List<String> loose = new ArrayList<>();
    new TreePathScanner<Void, Void>() {
      private void look(List<? extends TypeMirror> thrown) {
        for (TypeMirror t : thrown) {
          Answer a = answer(getCurrentPath(), t);
          if (checked(t) && a.caught() == 0 && !a.declared()) loose.add(shown(t));
        }
      }

      @Override
      public Void visitMethodInvocation(MethodInvocationTree m, Void none) {
        if (trees.getElement(getCurrentPath()) instanceof ExecutableElement e) look(e.getThrownTypes());
        return super.visitMethodInvocation(m, none);
      }

      @Override
      public Void visitThrow(ThrowTree t, Void none) {
        TypeMirror type = trees.getTypeMirror(new TreePath(getCurrentPath(), t.getExpression()));
        if (type != null && type.getKind() == TypeKind.DECLARED) look(List.of(type));
        return super.visitThrow(t, none);
      }
    }.scan(new TreePath(getCurrentPath(), tree.getBody()), null);
    if (!loose.isEmpty()) quiet = false;
    boolean refused = errors.stream().anyMatch(p -> p.code().contains("prob.found.req") && p.line() >= line(tree) && p.line() <= last(tree));
    function(tree, "lambda", target, shape, String.join(",", params), String.join(",", explicit), captures, line(tree.getBody()), gives == null ? "" : shown(gives), "", in, !in || !quiet || !refused, quiet ? "" : loose.get(0));
    return super.visitLambdaExpression(tree, none);
  }

  @Override
  public Void visitMemberReference(MemberReferenceTree tree, Void none) {
    TypeMirror target = target(getCurrentPath());
    ExecutableType shape = shape(target);
    Element e = trees.getElement(getCurrentPath()), on = trees.getElement(new TreePath(getCurrentPath(), tree.getQualifierExpression()));
    boolean byClass = on != null && (on.getKind().isClass() || on.getKind().isInterface());
    String kind = tree.getMode() == MemberReferenceTree.ReferenceMode.NEW ? "new" : e != null && e.getModifiers().contains(Modifier.STATIC) ? "static" : byClass ? "unbound" : "bound";
    boolean refused = errors.stream().anyMatch(p -> p.line() == line(tree));
    String gives = e instanceof ExecutableElement m ? kind.equals("new") ? m.getEnclosingElement().getSimpleName().toString() : shown(m.getReturnType()) : "";
    Set<String> captures = kind.equals("bound") ? Set.of(text(tree.getQualifierExpression())) : Set.of();
    function(tree, kind, target, shape, "", "", captures, line(tree), gives, "\"on\":" + quote(text(tree.getQualifierExpression())) + ",\"name\":" + quote(tree.getName().toString()) + ",\"takes\":" + (e instanceof ExecutableElement m ? m.getParameters().size() : 0) + ",", shape != null, !refused, "");
    return super.visitMemberReference(tree, none);
  }

  private void function(Tree tree, String kind, TypeMirror target, ExecutableType shape, String params, String explicit, Set<String> captures, long body, String gives, String more, boolean in, boolean out, String loose) {
    ExecutableElement method = method(target);
    String names = captures.stream().map(Bodies::quote).collect(Collectors.joining(","));
    if (target != null) functions.add(new Function((int) line(tree), shown(types.erasure(target)), List.copyOf(captures), text(tree)));
    TreePath parent = getCurrentPath().getParentPath();
    String variable = parent.getLeaf() instanceof VariableTree v ? v.getName().toString() : "";
    add("functions", "{\"line\":" + line(tree) + ",\"to\":" + last(tree) + ",\"body\":" + body + ",\"text\":" + quote(text(tree)) + ",\"kind\":\"" + kind + "\",\"variable\":" + quote(variable) + ",\"target\":" + (target == null ? "null" : quote(shown(target)))
        + (shape == null ? "" : ",\"method\":" + quote(method.getSimpleName().toString()) + ",\"in\":[" + shape.getParameterTypes().stream().map(t -> quote(shown(t))).collect(Collectors.joining(",")) + "],\"out\":" + quote(shown(shape.getReturnType())) + ",\"throws\":[" + shape.getThrownTypes().stream().map(t -> quote(shown(t))).collect(Collectors.joining(",")) + "]")
        + ",\"params\":[" + params + "],\"explicit\":[" + explicit + "]," + more + "\"gives\":" + quote(gives) + ",\"captures\":[" + names + "],\"fits\":{\"in\":" + in + ",\"out\":" + out + ",\"throws\":" + loose.isEmpty() + (loose.isEmpty() ? "" : ",\"loose\":" + quote(loose)) + "}}");
  }

  /** The type a lambda is for: the one the compiler gave it or, when it gave none, the one its variable declares. */
  private TypeMirror target(TreePath path) {
    TypeMirror type = trees.getTypeMirror(path);
    if (method(type) != null) return type;
    if (path.getParentPath().getLeaf() instanceof VariableTree v && v.getType() != null && positions.getStartPosition(unit, v.getType()) >= 0) {
      type = trees.getTypeMirror(new TreePath(path.getParentPath(), v.getType()));
      if (method(type) != null) return type;
    }
    return null;
  }

  /** The only abstract method of an interface, not counting the ones of Object. */
  private ExecutableElement method(TypeMirror type) {
    if (!(type instanceof DeclaredType d) || type.getKind() != TypeKind.DECLARED || !(d.asElement() instanceof TypeElement e) || !e.getKind().isInterface()) return null;
    TypeElement object = elements.getTypeElement("java.lang.Object");
    List<ExecutableElement> open = ElementFilter.methodsIn(elements.getAllMembers(e)).stream()
        .filter(m -> m.getModifiers().contains(Modifier.ABSTRACT))
        .filter(m -> ElementFilter.methodsIn(object.getEnclosedElements()).stream().noneMatch(o -> o.getModifiers().contains(Modifier.PUBLIC) && o.getSimpleName().equals(m.getSimpleName()) && types.isSubsignature((ExecutableType) m.asType(), (ExecutableType) o.asType())))
        .toList();
    return open.size() == 1 ? open.get(0) : null;
  }

  private ExecutableType shape(TypeMirror type) {
    ExecutableElement m = method(type);
    return m == null ? null : (ExecutableType) types.asMemberOf((DeclaredType) type, m);
  }

  /** What the body of a lambda takes from outside: this, when it uses the object, and the local variables, in order. A constant is not taken: its value is written in the code. */
  private Set<String> captured(LambdaExpressionTree tree) {
    Set<String> names = new LinkedHashSet<>();
    Set<Element> inside = new HashSet<>();
    boolean[] self = {false};
    new TreePathScanner<Void, Void>() {
      @Override
      public Void visitVariable(VariableTree v, Void none) {
        inside.add(trees.getElement(getCurrentPath()));
        return super.visitVariable(v, none);
      }

      @Override
      public Void visitIdentifier(IdentifierTree i, Void none) {
        Element e = trees.getElement(getCurrentPath());
        if (i.getName().contentEquals("this")) self[0] = true;
        if (e == null || inside.contains(e)) return null;
        if (LOCALS.contains(e.getKind())) {
          if (!(e instanceof VariableElement v) || v.getConstantValue() == null) names.add(i.getName().toString());
        } else if ((e.getKind() == ElementKind.FIELD || e.getKind() == ElementKind.METHOD) && !e.getModifiers().contains(Modifier.STATIC)) self[0] = true;
        return null;
      }
    }.scan(getCurrentPath(), null);
    if (!self[0]) return names;
    Set<String> all = new LinkedHashSet<>();
    all.add("this");
    all.addAll(names);
    return all;
  }

  // ---------------------------------------------------------------- calls, and the messages for a logger

  @Override
  public Void visitMethodInvocation(MethodInvocationTree tree, Void none) {
    join(tree);
    if (trees.getElement(getCurrentPath()) instanceof ExecutableElement e) {
      risk(tree, "call", text(tree), e.getThrownTypes());
      if (e.getEnclosingElement() instanceof TypeElement t && t.getQualifiedName().contentEquals("java.util.logging.Logger") && tree.getMethodSelect() instanceof MemberSelectTree m) {
        List<? extends ExpressionTree> with = tree.getArguments();
        String name = m.getIdentifier().toString();
        String level = LEVELS.contains(name) ? name.toUpperCase(java.util.Locale.ROOT) : name.equals("log") && !with.isEmpty() ? text(with.get(0)).replaceFirst("^Level\\.", "") : null;
        if (level != null) {
          ExpressionTree said = with.get(name.equals("log") ? 1 : 0);
          add("logs", "{\"line\":" + line(tree) + ",\"on\":" + quote(text(m.getExpression())) + ",\"level\":" + quote(level) + ",\"text\":" + quote(said instanceof LiteralTree l ? String.valueOf(l.getValue()) : text(said)) + "}");
        }
      }
    }
    return super.visitMethodInvocation(tree, none);
  }

  /** A function made from two others: andThen, compose, and, or. The names are enough: when the two do not fit, the compiler finds no method. */
  private void join(MethodInvocationTree tree) {
    if (tree.getArguments().size() != 1 || !(tree.getMethodSelect() instanceof MemberSelectTree m)) return;
    String how = m.getIdentifier().toString();
    if (!Set.of("andThen", "compose", "and", "or").contains(how)) return;
    ExpressionTree on = m.getExpression(), with = tree.getArguments().get(0);
    boolean before = how.equals("compose");
    ExecutableType a = shape(typeOf(on)), b = shape(typeOf(with));
    if (a == null || b == null) return;
    ExecutableType first = before ? b : a, second = before ? a : b;
    boolean fits = second.getParameterTypes().isEmpty() || first.getReturnType().getKind() == TypeKind.VOID || first.getReturnType().getKind().isPrimitive() || types.isSubtype(first.getReturnType(), second.getParameterTypes().get(0));
    // The variable that receives it: a program with two is told by the one that is called.
    String variable = getCurrentPath().getParentPath().getLeaf() instanceof VariableTree v ? ",\"variable\":" + quote(v.getName().toString()) : "";
    add("joins", "{\"line\":" + line(tree) + variable + ",\"text\":" + quote(text(tree)) + ",\"how\":" + quote(how) + ",\"first\":" + part(before ? with : on, first) + ",\"second\":" + part(before ? on : with, second) + ",\"fits\":" + fits + "}");
  }

  private String part(ExpressionTree tree, ExecutableType shape) {
    return "[" + quote(text(tree)) + "," + quote(shape.getParameterTypes().stream().map(Bodies::shown).collect(Collectors.joining(", "))) + "," + quote(shown(shape.getReturnType())) + "]";
  }

  // ---------------------------------------------------------------- helpers

  /** The name of the method that the current tree is in. */
  private String method() {
    for (TreePath p = getCurrentPath(); p != null; p = p.getParentPath()) {
      if (p.getLeaf() instanceof LambdaExpressionTree) return "lambda";
      if (p.getLeaf() instanceof MethodTree m) return m.getName().toString();
    }
    return "";
  }

  private TypeMirror typeOf(Tree tree) {
    TreePath path = trees.getPath(unit, tree);
    return path == null ? null : trees.getTypeMirror(path);
  }

  private static String shown(TypeMirror type) { return type == null ? "" : Tracer.simple(type.toString()); }

  private long line(Tree tree) { return lines.getLineNumber(positions.getStartPosition(unit, tree)); }

  private long last(Tree tree) { return lines.getLineNumber(positions.getEndPosition(unit, tree) - 1); }

  /** The text of a tree as it is written, in one line; empty for what the compiler adds, such as the call of super(). */
  private String text(Tree tree) {
    int from = (int) positions.getStartPosition(unit, tree), to = (int) positions.getEndPosition(unit, tree);
    return from < 0 || to < from ? "" : source.substring(from, to).replaceAll("\\s+", " ");
  }

  private void add(String kind, String json) {
    if (!found.get(kind).contains(json)) found.get(kind).add(json);
  }

  private static String quote(String text) { return Runner.quote(text); }
}

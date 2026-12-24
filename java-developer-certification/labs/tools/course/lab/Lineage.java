package course.lab;

import com.sun.source.tree.BindingPatternTree;
import com.sun.source.tree.CaseTree;
import com.sun.source.tree.ClassTree;
import com.sun.source.tree.CompilationUnitTree;
import com.sun.source.tree.DeconstructionPatternTree;
import com.sun.source.tree.ExpressionTree;
import com.sun.source.tree.IdentifierTree;
import com.sun.source.tree.InstanceOfTree;
import com.sun.source.tree.LineMap;
import com.sun.source.tree.MemberSelectTree;
import com.sun.source.tree.MethodInvocationTree;
import com.sun.source.tree.MethodTree;
import com.sun.source.tree.ParenthesizedTree;
import com.sun.source.tree.PatternCaseLabelTree;
import com.sun.source.tree.PatternTree;
import com.sun.source.tree.SwitchExpressionTree;
import com.sun.source.tree.SwitchTree;
import com.sun.source.tree.Tree;
import com.sun.source.tree.TypeCastTree;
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
import java.util.TreeMap;
import java.util.stream.Collectors;
import javax.lang.model.element.Element;
import javax.lang.model.element.ElementKind;
import javax.lang.model.element.ExecutableElement;
import javax.lang.model.element.Modifier;
import javax.lang.model.element.TypeElement;
import javax.lang.model.type.DeclaredType;
import javax.lang.model.type.ExecutableType;
import javax.lang.model.type.TypeKind;
import javax.lang.model.type.TypeMirror;
import javax.lang.model.type.TypeVariable;
import javax.lang.model.util.ElementFilter;
import javax.lang.model.util.Elements;
import javax.lang.model.util.Types;
import javax.tools.ToolProvider;

/**
 * What the compiler of the JDK knows of how the types of a program are related, for a recording: it
 * is there even when the program does not compile.
 *
 * <p>types, each class and interface with what it extends, whom it permits, its methods and the
 * abstract ones it leaves pending. sends, each use of a method or a field through a reference: what
 * the declared type offers and, for each class the object could be of, the body that runs.
 * overrides, each method that has the name of one of a supertype, with the rules it has to keep.
 * tests, each cast and each instanceof, and with them above, what each type has above it, also the
 * ones of the JDK: the declared types and the ones asked for, as the compiler knows them, and the
 * class of each object of the run. funnels, the cases of each switch with patterns. generics,
 * the variables with type arguments, what is left of them when erased, the casts the compiler
 * writes, and what can go in and come out through each one.
 */
final class Lineage extends TreePathScanner<Void, Void> {
  /** What a recording can bring of this. */
  static final List<String> KINDS = List.of("types", "sends", "overrides", "tests", "funnels", "generics");

  private final Map<String, List<String>> found = new LinkedHashMap<>();
  private final Set<Integer> starts = new HashSet<>();
  private final Map<String, Set<String>> above = new TreeMap<>();
  /** The types the program declares, in order, without the one that has the main method. */
  private final List<TypeElement> own = new ArrayList<>();
  private final Trees trees;
  private final SourcePositions positions;
  private final CompilationUnitTree unit;
  private final LineMap lines;
  private final String source;
  private final Types types;
  private final Elements elements;
  private final TypeElement object;

  private Lineage(JavacTask task, CompilationUnitTree unit, String source) {
    this.trees = Trees.instance(task);
    this.positions = trees.getSourcePositions();
    this.unit = unit;
    this.lines = unit.getLineMap();
    this.source = source;
    this.types = task.getTypes();
    this.elements = task.getElements();
    this.object = elements.getTypeElement("java.lang.Object");
    KINDS.forEach(kind -> found.put(kind, new ArrayList<>()));
  }

  /** What was asked for, as the fields of a JSON object, each one after a comma. */
  static String json(Runner.Compiled c, Set<String> more, Map<String, Set<String>> ran) throws Exception {
    if (KINDS.stream().noneMatch(more::contains)) return "";
    Lineage one = read(c);
    StringBuilder b = new StringBuilder();
    for (String kind : KINDS) if (more.contains(kind)) b.append(",\"").append(kind).append("\":[").append(String.join(",", one.found.get(kind))).append(']');
    if (more.contains("tests")) {
      ran.forEach(one.above::putIfAbsent);
      b.append(",\"above\":{").append(one.above.entrySet().stream().map(e -> quote(e.getKey()) + ":[" + e.getValue().stream().map(Lineage::quote).collect(Collectors.joining(",")) + "]").collect(Collectors.joining(","))).append('}');
    }
    return b.toString();
  }

  /** What a type has above it, itself first, with no type arguments: they are not there when a cast or an instanceof asks. */
  private void climb(TypeMirror type) {
    TypeMirror plain = types.erasure(type);
    if (plain.getKind() == TypeKind.DECLARED && !above.containsKey(shown(plain))) climb(plain, above.computeIfAbsent(shown(plain), k -> new LinkedHashSet<>()));
  }

  private void climb(TypeMirror plain, Set<String> all) {
    if (all.add(shown(plain))) for (TypeMirror up : types.directSupertypes(plain)) climb(types.erasure(up), all);
  }

  /** The lines where the switches with patterns of a program start. */
  static Set<Integer> patterns(Runner.Compiled c) throws Exception { return read(c).starts; }

  private static Lineage read(Runner.Compiled c) throws Exception {
    JavacTask task = (JavacTask) ToolProvider.getSystemJavaCompiler().getTask(null, null, d -> { }, null, null, List.of(new Runner.Source(c.unit(), c.source())));
    CompilationUnitTree unit = task.parse().iterator().next();
    task.analyze();
    Lineage one = new Lineage(task, unit, c.source());
    new TreePathScanner<Void, Void>() {
      @Override
      public Void visitClass(ClassTree tree, Void none) {
        boolean main = tree.getMembers().stream().anyMatch(m -> m instanceof MethodTree t && t.getName().contentEquals("main") && t.getModifiers().getFlags().contains(Modifier.STATIC));
        if (!main && !tree.getSimpleName().isEmpty() && one.trees.getElement(getCurrentPath()) instanceof TypeElement type) one.own.add(type);
        return super.visitClass(tree, none);
      }
    }.scan(unit, null);
    for (TypeElement type : one.own) {
      one.type(type);
      one.overrides(type);
    }
    one.scan(unit, null);
    return one;
  }

  // ---------------------------------------------------------------- the tree of types

  private void type(TypeElement type) {
    Set<Modifier> flags = type.getModifiers();
    String kind = switch (type.getKind()) {
      case INTERFACE, ANNOTATION_TYPE -> "interface";
      case RECORD -> "record";
      case ENUM -> "enum";
      default -> flags.contains(Modifier.ABSTRACT) ? "abstract" : "class";
    };
    List<String> up = new ArrayList<>(), permits = new ArrayList<>(), has = new ArrayList<>(), pending = new ArrayList<>();
    for (TypeMirror t : types.directSupertypes(type.asType())) if (own.contains(types.asElement(t))) up.add(quote(name(types.asElement(t))));
    for (TypeMirror t : type.getPermittedSubclasses()) permits.add(quote(shown(t)));
    for (ExecutableElement m : ElementFilter.methodsIn(type.getEnclosedElements())) {
      if (elements.getOrigin(m) != Elements.Origin.EXPLICIT || line(trees.getTree(m)) == 0) continue;
      Set<Modifier> f = m.getModifiers();
      String how = f.contains(Modifier.STATIC) ? "static" : f.contains(Modifier.PRIVATE) ? "private" : f.contains(Modifier.ABSTRACT) ? "abstract" : f.contains(Modifier.DEFAULT) ? "default" : "body";
      has.add("[" + quote(signature(m)) + ",\"" + how + "\"," + line(trees.getTree(m)) + "]");
    }
    if (!kind.equals("interface")) {
      for (ExecutableElement m : ElementFilter.methodsIn(elements.getAllMembers(type))) if (m.getModifiers().contains(Modifier.ABSTRACT) && body(type, m) == null) pending.add(quote(signature(m)));
    }
    String door = flags.contains(Modifier.SEALED) ? "sealed" : flags.contains(Modifier.NON_SEALED) ? "non-sealed" : flags.contains(Modifier.FINAL) ? "final" : "open";
    add("types", "{\"name\":" + quote(name(type)) + ",\"kind\":\"" + kind + "\",\"line\":" + line(trees.getTree(type)) + ",\"door\":\"" + door + "\",\"up\":[" + String.join(",", up) + "],\"permits\":[" + String.join(",", permits) + "],\"has\":[" + String.join(",", has) + "],\"pending\":[" + String.join(",", pending) + "]}");
  }

  /** The body that runs when a method is called on an object of a class: the one of the class, of the nearest superclass, or a default one. */
  private ExecutableElement body(TypeElement of, ExecutableElement called) {
    for (TypeElement k = of; k != null; k = above(k)) {
      for (ExecutableElement m : ElementFilter.methodsIn(k.getEnclosedElements())) if (!m.getModifiers().contains(Modifier.ABSTRACT) && !m.getModifiers().contains(Modifier.DEFAULT) && (m.equals(called) || elements.overrides(m, called, of))) return m;
    }
    ExecutableElement best = null;
    for (ExecutableElement m : ElementFilter.methodsIn(elements.getAllMembers(of))) {
      if (m.getModifiers().contains(Modifier.DEFAULT) && (m.equals(called) || elements.overrides(m, called, of)) && (best == null || elements.overrides(m, best, of))) best = m;
    }
    return best;
  }

  private TypeElement above(TypeElement type) { return types.asElement(type.getSuperclass()) instanceof TypeElement t ? t : null; }

  /** The superclasses of a class, itself first. */
  private List<TypeElement> chain(TypeElement type) {
    List<TypeElement> all = new ArrayList<>();
    for (TypeElement k = type; k != null; k = above(k)) all.add(k);
    return all;
  }

  // ---------------------------------------------------------------- the rules of overriding

  private static final List<String> ACCESS = List.of("private", "package", "protected", "public");

  private static String access(ExecutableElement m) {
    for (String level : ACCESS) if (m.getModifiers().stream().anyMatch(f -> f.toString().equals(level))) return level;
    return "package";
  }

  private boolean checked(TypeMirror t) {
    return !types.isSubtype(t, elements.getTypeElement("java.lang.RuntimeException").asType()) && !types.isSubtype(t, elements.getTypeElement("java.lang.Error").asType());
  }

  private void overrides(TypeElement type) {
    for (ExecutableElement m : ElementFilter.methodsIn(type.getEnclosedElements())) {
      if (elements.getOrigin(m) != Elements.Origin.EXPLICIT) continue;
      for (TypeElement s : own) {
        if (s.equals(type) || !types.isSubtype(types.erasure(type.asType()), types.erasure(s.asType()))) continue;
        for (ExecutableElement p : ElementFilter.methodsIn(s.getEnclosedElements())) {
          if (!p.getSimpleName().equals(m.getSimpleName())) continue;
          boolean same = types.isSubsignature((ExecutableType) m.asType(), (ExecutableType) p.asType());
          TypeMirror a = m.getReturnType(), b = p.getReturnType();
          boolean returns = a.getKind().isPrimitive() || a.getKind() == TypeKind.VOID || b.getKind().isPrimitive() || b.getKind() == TypeKind.VOID ? types.isSameType(a, b) : types.isSubtype(types.erasure(a), types.erasure(b));
          boolean opens = ACCESS.indexOf(access(m)) >= ACCESS.indexOf(access(p));
          boolean quiet = m.getThrownTypes().stream().allMatch(t -> !checked(t) || p.getThrownTypes().stream().anyMatch(u -> types.isSubtype(t, u)));
          boolean marked = m.getAnnotation(Override.class) != null;
          add("overrides", "{\"class\":" + quote(name(type)) + ",\"line\":" + named(m) + ",\"marked\":" + marked + ",\"parent\":" + quote(name(s)) + ",\"at\":" + named(p) + ",\"checks\":["
              + String.join(",", check("signature", signature(p), signature(m), same), check("returns", shown(b), shown(a), returns), check("access", access(p), access(m), opens), check("throws", thrown(p), thrown(m), quiet)) + "]}");
        }
      }
    }
  }

  private static String check(String what, String parent, String child, boolean ok) { return "[\"" + what + "\"," + quote(parent) + "," + quote(child) + "," + ok + "]"; }

  private String thrown(ExecutableElement m) { return m.getThrownTypes().stream().map(Lineage::shown).collect(Collectors.joining(", ")); }

  /** The line where the name of a method is written: an annotation can be on the one above. */
  private long named(ExecutableElement m) {
    Tree tree = trees.getTree(m);
    if (!(tree instanceof MethodTree t)) return 0;
    return t.getReturnType() == null ? line(t) : line(t.getReturnType());
  }

  // ---------------------------------------------------------------- what is asked through a reference

  @Override
  public Void visitMethodInvocation(MethodInvocationTree tree, Void none) {
    ExpressionTree select = tree.getMethodSelect();
    if (select instanceof MemberSelectTree m) {
      send(tree, m.getExpression(), m.getIdentifier().toString(), true);
    } else if (select instanceof IdentifierTree i && !i.getName().contentEquals("this") && !i.getName().contentEquals("super")) {
      send(tree, null, i.getName().toString(), true);
    }
    return super.visitMethodInvocation(tree, none);
  }

  @Override
  public Void visitMemberSelect(MemberSelectTree tree, Void none) {
    boolean called = getCurrentPath().getParentPath().getLeaf() instanceof MethodInvocationTree m && m.getMethodSelect() == tree;
    if (!called && !Set.of("super", "this", "class").contains(tree.getIdentifier().toString())) {
      send(tree, tree.getExpression(), tree.getIdentifier().toString(), false);
      written(tree);
    }
    return super.visitMemberSelect(tree, none);
  }

  private void send(ExpressionTree tree, ExpressionTree on, String name, boolean method) {
    TypeElement through = on == null ? enclosing() : declared(typeOf(on));
    if (through == null || !(own.contains(through) || through.equals(object))) return;
    Element where = on == null ? null : trees.getElement(new TreePath(getCurrentPath(), on));
    boolean byClass = where != null && (where.getKind().isClass() || where.getKind().isInterface());
    Element e = trees.getElement(getCurrentPath());
    if (e == null || !e.getSimpleName().contentEquals(name) || !(method ? e instanceof ExecutableElement : e.getKind().isField()) || !(e.getEnclosingElement() instanceof TypeElement)) {
      e = elements.getAllMembers(through).stream().filter(x -> x.getSimpleName().contentEquals(name) && (method ? x.getKind() == ElementKind.METHOD : x.getKind().isField())).findFirst().orElse(null);
    }
    String asked = on == null ? "this" : text(on);
    StringBuilder b = new StringBuilder("{\"line\":" + line(tree) + ",\"text\":" + quote(text(tree)) + ",\"on\":" + quote(asked) + ",\"type\":" + quote(name(through)) + ",\"byClass\":" + byClass);
    if (e == null) {
      b.append(",\"kind\":\"missing\",\"of\":").append(quote(name + (method ? "()" : ""))).append(",\"in\":{");
      List<String> have = new ArrayList<>();
      for (TypeElement c : own) if (types.isSubtype(c.asType(), through.asType())) c.getEnclosedElements().stream().filter(x -> x.getSimpleName().contentEquals(name)).findFirst().ifPresent(x -> have.add(quote(name(c)) + ":" + line(trees.getTree(x))));
      add("sends", b.append(String.join(",", have)).append("}}").toString());
      return;
    }
    Set<Modifier> f = e.getModifiers();
    String kind = asked.equals("super") ? "super" : !method ? "field" : f.contains(Modifier.STATIC) ? "static" : f.contains(Modifier.PRIVATE) ? "private" : "instance";
    b.append(",\"kind\":\"").append(kind).append("\",\"of\":").append(quote(e instanceof ExecutableElement m ? signature(m) : name)).append(",\"owner\":").append(quote(name(e.getEnclosingElement()))).append(",\"at\":").append(line(trees.getTree(e))).append(",\"runs\":{");
    List<String> runs = new ArrayList<>();
    for (TypeElement c : own) {
      if (c.getKind().isInterface() || !types.isSubtype(types.erasure(c.asType()), types.erasure(through.asType()))) continue;
      List<String> steps = new ArrayList<>();
      for (TypeElement k : chain(c)) steps.add(step(k, e, name, c));
      ExecutableElement runsIt = e instanceof ExecutableElement m ? body(c, m) : null;
      // A default method is in an interface: it is no part of the chain of classes.
      if (runsIt != null && runsIt.getEnclosingElement().getKind().isInterface()) steps.add("[" + quote(name(runsIt.getEnclosingElement())) + "," + quote(signature(runsIt)) + "," + line(trees.getTree(runsIt)) + ",true]");
      runs.add(quote(name(c)) + ":[" + String.join(",", steps) + "]");
    }
    add("sends", b.append(String.join(",", runs)).append("}}").toString());
  }

  /** What one class of the chain has for a member: its own version, with its line (0 in the JDK), and whether it is the same member or only one with its name. */
  private String step(TypeElement k, Element e, String name, TypeElement of) {
    Element near = null;
    for (Element x : k.getEnclosedElements()) {
      if (!x.getSimpleName().contentEquals(name) || (e instanceof ExecutableElement) != (x instanceof ExecutableElement)) continue;
      boolean same = x.equals(e) || !(e instanceof ExecutableElement) || (x instanceof ExecutableElement m && !m.getModifiers().contains(Modifier.ABSTRACT) && (elements.overrides(m, (ExecutableElement) e, of) || types.isSubsignature((ExecutableType) m.asType(), (ExecutableType) e.asType())));
      if (same) return "[" + quote(name(k)) + "," + quote(x instanceof ExecutableElement m ? signature(m) : name) + "," + line(trees.getTree(x)) + ",true]";
      near = x;
    }
    return near == null ? "[" + quote(name(k)) + "]" : "[" + quote(name(k)) + "," + quote(near instanceof ExecutableElement m ? signature(m) : name) + "," + line(trees.getTree(near)) + ",false]";
  }

  // ---------------------------------------------------------------- casts, instanceof and the switch with patterns

  @Override
  public Void visitTypeCast(TypeCastTree tree, Void none) {
    test(tree, "cast", tree.getExpression(), trees.getTypeMirror(new TreePath(getCurrentPath(), tree.getType())), null);
    return super.visitTypeCast(tree, none);
  }

  @Override
  public Void visitInstanceOf(InstanceOfTree tree, Void none) {
    PatternTree pattern = tree.getPattern();
    String name = pattern instanceof BindingPatternTree b ? b.getVariable().getName().toString() : null;
    test(tree, "instanceof", tree.getExpression(), pattern != null ? asked(new TreePath(getCurrentPath(), pattern)) : trees.getTypeMirror(new TreePath(getCurrentPath(), tree.getType())), name);
    return super.visitInstanceOf(tree, none);
  }

  private void test(ExpressionTree tree, String kind, ExpressionTree on, TypeMirror to, String name) {
    if (to == null || to.getKind().isPrimitive()) return;
    TypeMirror from = typeOf(on);
    climb(from);
    climb(to);
    add("tests", "{\"line\":" + line(tree) + ",\"text\":" + quote(text(tree)) + ",\"kind\":\"" + kind + "\",\"on\":" + quote(text(on)) + ",\"from\":" + quote(shown(from)) + ",\"to\":" + quote(shown(to)) + (name == null ? "" : ",\"name\":" + quote(name)) + "}");
  }

  /** The type a pattern asks for. */
  private TypeMirror asked(TreePath pattern) {
    if (pattern.getLeaf() instanceof BindingPatternTree b) return trees.getTypeMirror(new TreePath(new TreePath(pattern, b.getVariable()), b.getVariable().getType()));
    if (pattern.getLeaf() instanceof DeconstructionPatternTree d) return trees.getTypeMirror(new TreePath(pattern, d.getDeconstructor()));
    return null;
  }

  @Override
  public Void visitSwitch(SwitchTree tree, Void none) {
    funnel(tree, tree.getExpression(), tree.getCases());
    return super.visitSwitch(tree, none);
  }

  @Override
  public Void visitSwitchExpression(SwitchExpressionTree tree, Void none) {
    funnel(tree, tree.getExpression(), tree.getCases());
    return super.visitSwitchExpression(tree, none);
  }

  private void funnel(Tree tree, ExpressionTree selector, List<? extends CaseTree> cases) {
    if (cases.stream().flatMap(c -> c.getLabels().stream()).noneMatch(l -> l instanceof PatternCaseLabelTree)) return;
    starts.add((int) line(tree));
    ExpressionTree on = selector instanceof ParenthesizedTree p ? p.getExpression() : selector;
    List<String> list = new ArrayList<>();
    for (CaseTree one : cases) {
      TreePath path = new TreePath(getCurrentPath(), one);
      List<String> names = new ArrayList<>(), of = new ArrayList<>();
      one.getLabels().forEach(l -> {
        names.add(text(l));
        if (l instanceof PatternCaseLabelTree p) of.add(quote(shown(asked(new TreePath(new TreePath(path, l), p.getPattern())))));
      });
      list.add("{\"line\":" + line(one) + ",\"to\":" + end(one) + ",\"label\":" + quote(String.join(", ", names)) + ",\"of\":[" + String.join(",", of) + "]" + (one.getGuard() == null ? "" : ",\"when\":" + quote(text(one.getGuard()))) + "}");
    }
    add("funnels", "{\"line\":" + line(tree) + ",\"to\":" + end(tree) + ",\"on\":" + quote(text(on)) + ",\"type\":" + quote(shown(typeOf(on, selector))) + ",\"cases\":[" + String.join(",", list) + "]}");
  }

  // ---------------------------------------------------------------- what the compiler knows and the running program does not

  @Override
  public Void visitVariable(VariableTree tree, Void none) {
    Element e = trees.getElement(getCurrentPath());
    if (e != null && e.asType() instanceof DeclaredType t && t.getKind() == TypeKind.DECLARED && ((TypeElement) t.asElement()).getTypeParameters().size() > 0) {
      add("generics", "{\"what\":\"var\",\"line\":" + line(tree) + ",\"name\":" + quote(e.getSimpleName().toString()) + ",\"type\":" + quote(shown(t)) + ",\"plain\":" + quote(shown(types.erasure(t))) + "}");
      if (t.getTypeArguments().size() == 1) through(tree, e, t);
    } else if (e != null && e.getKind() == ElementKind.FIELD && e.asType() instanceof TypeVariable) {
      add("generics", "{\"what\":\"field\",\"line\":" + line(tree) + ",\"name\":" + quote(name(e.getEnclosingElement()) + "." + e.getSimpleName()) + ",\"type\":" + quote(shown(e.asType())) + ",\"plain\":" + quote(shown(types.erasure(e.asType()))) + "}");
    }
    return super.visitVariable(tree, none);
  }

  /** What can go in and come out through a variable with one type argument, and which types that argument could really be. */
  private void through(VariableTree tree, Element e, DeclaredType t) {
    TypeMirror inside = ((DeclaredType) types.capture(t)).getTypeArguments().get(0);
    TypeMirror out = inside instanceof TypeVariable v ? v.getUpperBound() : inside;
    List<TypeElement> all = new ArrayList<>(List.of(object));
    own.stream().filter(k -> k.getTypeParameters().isEmpty()).forEach(all::add);
    List<String> rows = new ArrayList<>();
    for (TypeElement k : all) {
      boolean may = types.isSubtype(types.getDeclaredType((TypeElement) t.asElement(), k.asType()), t);
      rows.add("[" + quote(name(k)) + "," + may + "," + types.isSubtype(k.asType(), inside) + "]");
    }
    add("generics", "{\"what\":\"through\",\"line\":" + line(tree) + ",\"name\":" + quote(e.getSimpleName().toString()) + ",\"type\":" + quote(shown(t)) + ",\"out\":" + quote(shown(out)) + ",\"rows\":[" + String.join(",", rows) + "]}");
  }

  /** The cast the compiler writes when what a generic member gives goes to a variable of its real type. */
  private void written(MemberSelectTree tree) {
    Element e = trees.getElement(getCurrentPath());
    if (e == null || !e.getKind().isField() || !(e.asType() instanceof TypeVariable) || !(getCurrentPath().getParentPath().getLeaf() instanceof VariableTree v)) return;
    TypeMirror to = trees.getElement(getCurrentPath().getParentPath()).asType(), plain = types.erasure(e.asType());
    if (to.getKind() == TypeKind.DECLARED && !types.isSubtype(plain, types.erasure(to))) add("generics", "{\"what\":\"cast\",\"line\":" + line(v) + ",\"text\":" + quote(text(tree)) + ",\"to\":" + quote(shown(types.erasure(to))) + ",\"plain\":" + quote(shown(plain)) + "}");
  }

  // ---------------------------------------------------------------- places, names and texts

  private void add(String kind, String one) { found.get(kind).add(one); }

  private static String quote(String s) { return Runner.quote(s); }

  private TypeElement enclosing() {
    for (TreePath p = getCurrentPath(); p != null; p = p.getParentPath()) if (p.getLeaf() instanceof ClassTree && trees.getElement(p) instanceof TypeElement type) return type;
    return null;
  }

  private static TypeElement declared(TypeMirror type) { return type instanceof DeclaredType d && d.getKind() == TypeKind.DECLARED && d.asElement() instanceof TypeElement e ? e : null; }

  private TypeMirror typeOf(ExpressionTree tree) { return trees.getTypeMirror(new TreePath(getCurrentPath(), tree)); }

  private TypeMirror typeOf(ExpressionTree tree, ExpressionTree around) { return tree == around ? typeOf(tree) : trees.getTypeMirror(new TreePath(new TreePath(getCurrentPath(), around), tree)); }

  private static String shown(TypeMirror type) { return type == null ? "?" : Tracer.simple(type.toString()); }

  private String name(Element type) { return type instanceof TypeElement t ? Tracer.simple(elements.getBinaryName(t).toString()) : type.getSimpleName().toString(); }

  private static String signature(ExecutableElement e) { return e.getSimpleName() + "(" + e.getParameters().stream().map(p -> shown(p.asType())).collect(Collectors.joining(", ")) + ")"; }

  private long line(Tree tree) { return tree == null || positions.getStartPosition(unit, tree) < 0 ? 0 : lines.getLineNumber(positions.getStartPosition(unit, tree)); }

  private long end(Tree tree) { return lines.getLineNumber(positions.getEndPosition(unit, tree) - 1); }

  private String text(Tree tree) { return source.substring((int) positions.getStartPosition(unit, tree), (int) positions.getEndPosition(unit, tree)); }
}

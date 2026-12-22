package course.lab;

import com.sun.source.tree.BlockTree;
import com.sun.source.tree.ClassTree;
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
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import javax.lang.model.element.Element;
import javax.lang.model.element.ElementKind;
import javax.lang.model.element.ExecutableElement;
import javax.lang.model.element.Modifier;
import javax.lang.model.element.PackageElement;
import javax.lang.model.element.TypeElement;
import javax.lang.model.element.VariableElement;
import javax.lang.model.type.ArrayType;
import javax.lang.model.type.DeclaredType;
import javax.lang.model.type.PrimitiveType;
import javax.lang.model.type.TypeKind;
import javax.lang.model.type.TypeMirror;
import javax.lang.model.util.ElementFilter;
import javax.lang.model.util.Elements;
import javax.lang.model.util.Types;
import javax.tools.ToolProvider;

/**
 * What the compiler of the JDK knows of the classes of a program, for a recording: it is there even
 * when the program does not compile.
 *
 * <p>members, the parts of each class that run when it is initialized or when an object is born:
 * the fields with an initializer, the blocks, the constructors and the constants of an enum, with
 * their lines. records, what each record has and which of it the program wrote. calls, every call
 * to a method that has more than one version: the types it is called with, the candidates and the
 * phase in which each one applies. access, every use of a member of another class, or of a member
 * of the JDK that is not public: its modifier, where it is asked from and whether that is allowed.
 */
final class Declared extends TreePathScanner<Void, Void> {
  /** What a recording can bring of this. */
  static final List<String> KINDS = List.of("members", "records", "calls", "access");

  private final Trees trees;
  private final SourcePositions positions;
  private final CompilationUnitTree unit;
  private final LineMap lines;
  private final String source;
  private final Types types;
  private final Elements elements;
  private final List<String> members = new ArrayList<>();
  private final List<String> records = new ArrayList<>();
  private final List<String> calls = new ArrayList<>();
  private final List<String> access = new ArrayList<>();

  private Declared(JavacTask task, CompilationUnitTree unit, String source) {
    this.trees = Trees.instance(task);
    this.positions = trees.getSourcePositions();
    this.unit = unit;
    this.lines = unit.getLineMap();
    this.source = source;
    this.types = task.getTypes();
    this.elements = task.getElements();
  }

  /** What was asked for, as the fields of a JSON object, each one after a comma. */
  static String json(Runner.Compiled c, Set<String> more) throws Exception {
    if (KINDS.stream().noneMatch(more::contains)) return "";
    JavacTask task = (JavacTask) ToolProvider.getSystemJavaCompiler().getTask(null, null, d -> { }, null, null, List.of(new Runner.Source(c.unit(), c.source())));
    CompilationUnitTree unit = task.parse().iterator().next();
    task.analyze();
    Declared d = new Declared(task, unit, c.source());
    d.scan(unit, null);
    StringBuilder b = new StringBuilder();
    for (String kind : KINDS) {
      if (!more.contains(kind)) continue;
      List<String> found = switch (kind) {
        case "members" -> d.members;
        case "records" -> d.records;
        case "calls" -> d.calls;
        default -> d.access;
      };
      b.append(",\"").append(kind).append("\":[").append(String.join(",", found)).append(']');
    }
    return b.toString();
  }

  @Override
  public Void visitClass(ClassTree tree, Void none) {
    if (trees.getElement(getCurrentPath()) instanceof TypeElement type) {
      String name = Tracer.simple(elements.getBinaryName(type).toString());
      for (Tree member : tree.getMembers()) {
        // What the compiler adds, such as the default constructor, has no end in the source.
        if (positions.getEndPosition(unit, member) < 0) continue;
        if (member instanceof BlockTree block) {
          member(name, block.isStatic() ? "static-block" : "block", member);
        } else if (member instanceof MethodTree method && method.getReturnType() == null) {
          if (trees.getElement(new TreePath(getCurrentPath(), member)) instanceof ExecutableElement e && elements.getOrigin(e) == Elements.Origin.EXPLICIT) member(name, "constructor", member);
        } else if (member instanceof VariableTree field) {
          Element e = trees.getElement(new TreePath(getCurrentPath(), member));
          if (e != null && e.getKind() == ElementKind.ENUM_CONSTANT) member(name, "constant", member);
          else if (field.getInitializer() != null) member(name, field.getModifiers().getFlags().contains(Modifier.STATIC) ? "static-field" : "field", member);
        }
      }
      if (type.getKind() == ElementKind.RECORD) record(name, tree, type);
    }
    return super.visitClass(tree, none);
  }

  private void member(String type, String kind, Tree tree) {
    members.add("{\"class\":" + Runner.quote(type) + ",\"kind\":\"" + kind + "\",\"line\":" + line(tree) + ",\"to\":" + end(tree) + "}");
  }

  /** A record: its components and its members, with the line of the ones the program wrote. */
  private void record(String name, ClassTree tree, TypeElement type) {
    List<String> components = new ArrayList<>(), has = new ArrayList<>(), of = new ArrayList<>();
    for (var c : ElementFilter.recordComponentsIn(type.getEnclosedElements())) {
      components.add("[" + Runner.quote(shown(c.asType())) + "," + Runner.quote(c.getSimpleName().toString()) + "]");
      has.add(has("private final " + shown(c.asType()) + " " + c.getSimpleName(), 0));
      of.add(shown(c.asType()));
    }
    for (ExecutableElement e : ElementFilter.constructorsIn(type.getEnclosedElements())) has.add(has(signature(e, name), written(tree, e)));
    for (ExecutableElement e : ElementFilter.methodsIn(type.getEnclosedElements())) has.add(has(signature(e, e.getSimpleName().toString()), written(tree, e)));
    records.add("{\"name\":" + Runner.quote(name) + ",\"line\":" + line(tree) + ",\"components\":[" + String.join(",", components) + "],\"has\":[" + String.join(",", has) + "]}");
  }

  private static String has(String what, long line) {
    return "[" + Runner.quote(what) + "," + line + "]";
  }

  /** The line of a member the program wrote, or 0 for one the compiler added. */
  private long written(ClassTree owner, ExecutableElement e) {
    Tree tree = trees.getTree(e);
    if (tree == null || elements.getOrigin(e) != Elements.Origin.EXPLICIT || positions.getEndPosition(unit, tree) < 0) return 0;
    return owner.getMembers().contains(tree) ? line(tree) : 0;
  }

  // ---------------------------------------------------------------- the calls the compiler resolves

  @Override
  public Void visitMethodInvocation(MethodInvocationTree tree, Void none) {
    ExpressionTree select = tree.getMethodSelect();
    String name = select instanceof MemberSelectTree m ? m.getIdentifier().toString() : select.toString();
    TypeElement owner = select instanceof MemberSelectTree m ? declared(typeOf(m.getExpression())) : enclosing();
    if (owner != null && trees.getTree(owner) != null && !name.equals("this") && !name.equals("super")) {
      List<ExecutableElement> candidates = ElementFilter.methodsIn(elements.getAllMembers(owner)).stream().filter(e -> e.getSimpleName().contentEquals(name)).toList();
      if (candidates.size() > 1) call(tree, name, candidates);
    }
    return super.visitMethodInvocation(tree, none);
  }

  private void call(MethodInvocationTree tree, String name, List<ExecutableElement> candidates) {
    List<TypeMirror> with = new ArrayList<>();
    tree.getArguments().forEach(a -> with.add(typeOf(a)));
    Element chosen = trees.getElement(getCurrentPath());
    List<String> list = new ArrayList<>(), given = new ArrayList<>();
    for (ExecutableElement e : candidates) {
      list.add("{\"of\":" + Runner.quote(signature(e, name)) + ",\"line\":" + line(trees.getTree(e)) + ",\"phase\":" + phase(e, with) + (e.equals(chosen) ? ",\"chosen\":true" : "") + "}");
    }
    with.forEach(t -> given.add(Runner.quote(t.getKind() == TypeKind.NULL ? "null" : shown(t))));
    calls.add("{\"line\":" + line(tree) + ",\"text\":" + Runner.quote(text(tree)) + ",\"with\":[" + String.join(",", given) + "],\"candidates\":[" + String.join(",", list) + "]}");
  }

  /** The phase in which a candidate applies: 1, by subtyping and widening alone; 2, with boxing or unboxing; 3, with a variable number of arguments; 0, never. */
  private int phase(ExecutableElement e, List<TypeMirror> with) {
    List<? extends VariableElement> parameters = e.getParameters();
    for (int phase = 1; phase <= 3; phase++) {
      boolean spread = phase == 3;
      if (spread && !e.isVarArgs()) return 0;
      if (spread ? with.size() < parameters.size() - 1 : with.size() != parameters.size()) continue;
      boolean fits = true;
      for (int i = 0; i < with.size() && fits; i++) {
        TypeMirror to = parameters.get(Math.min(i, parameters.size() - 1)).asType();
        if (spread && i >= parameters.size() - 1) to = ((ArrayType) to).getComponentType();
        fits = phase == 1 ? types.isSubtype(with.get(i), types.erasure(to)) : loose(with.get(i), types.erasure(to));
      }
      if (fits) return phase;
    }
    return 0;
  }

  /** Whether a value can go to a parameter when boxing and unboxing are allowed too. */
  private boolean loose(TypeMirror from, TypeMirror to) {
    if (types.isSubtype(from, to)) return true;
    if (from instanceof PrimitiveType p) return !to.getKind().isPrimitive() && types.isSubtype(types.boxedClass(p).asType(), to);
    if (!to.getKind().isPrimitive() || !(from instanceof DeclaredType)) return false;
    try {
      return types.isSubtype(types.unboxedType(from), to);
    } catch (IllegalArgumentException notAWrapper) {
      return false;
    }
  }

  // ---------------------------------------------------------------- who asks for a member

  @Override
  public Void visitMemberSelect(MemberSelectTree tree, Void none) {
    TypeElement through = declared(typeOf(tree.getExpression()));
    if (through != null) ask(tree, tree.getIdentifier().toString(), through);
    return super.visitMemberSelect(tree, none);
  }

  @Override
  public Void visitIdentifier(IdentifierTree tree, Void none) {
    Element e = trees.getElement(getCurrentPath());
    boolean called = getCurrentPath().getParentPath().getLeaf() instanceof MethodInvocationTree m && m.getMethodSelect() == tree;
    if (e != null && (e.getKind() == ElementKind.FIELD || (called && e.getKind() == ElementKind.METHOD))) ask(tree, tree.getName().toString(), null);
    return null;
  }

  /** Writes down one use of a member. through is the type of what is before the dot, or null when there is nothing before the name. */
  private void ask(ExpressionTree tree, String name, TypeElement through) {
    TypeElement from = enclosing();
    if (from == null) return;
    boolean call = getCurrentPath().getParentPath().getLeaf() instanceof MethodInvocationTree m && m.getMethodSelect() == tree;
    // Looked up by its name: the compiler gives no element for a member that cannot be used.
    Element member = elements.getAllMembers(through == null ? from : through).stream()
        .filter(e -> e.getSimpleName().contentEquals(name) && (call ? e.getKind() == ElementKind.METHOD : e.getKind().isField()))
        .findFirst().orElse(null);
    if (member == null || !(member.getEnclosingElement() instanceof TypeElement owner)) return;
    Set<Modifier> flags = member.getModifiers();
    boolean own = trees.getTree(owner) != null;
    if (owner.equals(from) || (!own && flags.contains(Modifier.PUBLIC))) return;
    PackageElement at = elements.getPackageOf(owner), here = elements.getPackageOf(from);
    boolean child = types.isSubtype(types.erasure(from.asType()), types.erasure(owner.asType()));
    String place = at.equals(here) ? "package" : child ? "subclass" : "other";
    String level = flags.contains(Modifier.PUBLIC) ? "public" : flags.contains(Modifier.PROTECTED) ? "protected" : flags.contains(Modifier.PRIVATE) ? "private" : "package";
    boolean right = through == null || types.isSubtype(types.erasure(through.asType()), types.erasure(from.asType()));
    boolean ok = switch (level) {
      case "public" -> true;
      case "private" -> false;
      case "package" -> place.equals("package");
      default -> place.equals("package") || (place.equals("subclass") && right);
    };
    access.add("{\"line\":" + line(tree) + ",\"text\":" + Runner.quote(text(tree)) + ",\"member\":" + Runner.quote(name) + ",\"level\":\"" + level + "\",\"owner\":" + Runner.quote(owner.getSimpleName().toString()) + ",\"pack\":" + Runner.quote(at.getQualifiedName().toString())
        + ",\"from\":" + Runner.quote(from.getSimpleName().toString()) + ",\"place\":\"" + place + "\"" + (through == null ? "" : ",\"through\":" + Runner.quote(through.getSimpleName().toString())) + ",\"ok\":" + ok + "}");
  }

  // ---------------------------------------------------------------- places, texts and types

  private TypeElement enclosing() {
    for (TreePath p = getCurrentPath(); p != null; p = p.getParentPath()) {
      if (p.getLeaf() instanceof ClassTree && trees.getElement(p) instanceof TypeElement type) return type;
    }
    return null;
  }

  private TypeElement declared(TypeMirror type) { return type instanceof DeclaredType d && d.getKind() == TypeKind.DECLARED && d.asElement() instanceof TypeElement e ? e : null; }

  private TypeMirror typeOf(ExpressionTree tree) { return trees.getTypeMirror(new TreePath(getCurrentPath(), tree)); }

  private static String shown(TypeMirror type) { return Tracer.simple(type.toString()); }

  /** A method as it is told apart from the ones of its name: show(int...). */
  private static String signature(ExecutableElement e, String name) {
    List<String> of = new ArrayList<>();
    e.getParameters().forEach(p -> of.add(shown(p.asType())));
    String all = String.join(", ", of);
    return name + "(" + (e.isVarArgs() && all.endsWith("[]") ? all.substring(0, all.length() - 2) + "..." : all) + ")";
  }

  private long line(Tree tree) { return tree == null ? 0 : lines.getLineNumber(positions.getStartPosition(unit, tree)); }

  private long end(Tree tree) { return lines.getLineNumber(positions.getEndPosition(unit, tree) - 1); }

  private String text(Tree tree) { return source.substring((int) positions.getStartPosition(unit, tree), (int) positions.getEndPosition(unit, tree)); }
}

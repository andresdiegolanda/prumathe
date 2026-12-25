package course.lab;

import com.sun.jdi.AbsentInformationException;
import com.sun.jdi.Location;
import com.sun.jdi.Method;
import com.sun.jdi.ReferenceType;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

/**
 * Where a loop that has all its code in one line starts each of its turns.
 *
 * <p>The debugging interface says when the program gets to another line, and a loop such as
 * {@code for (int i = 0; i < 3; i++);} never does: it makes all its turns in its own. {@link
 * Evaluator} says which loops of a program are like that, and here the bytecode of the method says
 * where each one goes into its body: right after the test let it in or, when the test comes last,
 * at the place it jumps back to. The recorder stops there, and the loop has a step per turn, as
 * the ones with their body in other lines have.
 */
final class Turns {
  private Turns() {}

  /** The places of the methods of a class where a turn of one of these loops starts: they come by the line they are on, with the kind of each one, in order. */
  static List<Location> of(ReferenceType type, Map<Integer, List<String>> loops) {
    List<Location> found = new ArrayList<>();
    for (Method method : type.methods()) {
      if (method.isAbstract() || method.isNative()) continue;
      TreeMap<Long, Integer> lines = new TreeMap<>();
      try {
        for (Location at : method.allLineLocations()) lines.put(at.codeIndex(), at.lineNumber());
      } catch (AbsentInformationException none) {
        continue;
      }
      if (lines.values().stream().noneMatch(loops::containsKey)) continue;
      byte[] code = method.bytecodes();
      // The jumps that go back inside one line: the place each one goes to, and the last one that goes there.
      TreeMap<Integer, Integer> back = new TreeMap<>();
      for (int pc = 0; pc < code.length; pc += size(code, pc)) {
        if (jumps(code, pc) && target(code, pc) <= pc && loops.containsKey(line(lines, pc)) && line(lines, target(code, pc)) == line(lines, pc)) back.merge(target(code, pc), pc, Math::max);
      }
      Map<Integer, Integer> seen = new TreeMap<>();
      back.forEach((from, to) -> {
        int line = line(lines, from), k = seen.merge(line, 1, Integer::sum) - 1;
        List<String> kinds = loops.get(line);
        if (k < kinds.size()) found.add(method.locationOfCodeIndex(body(code, from, to, kinds.get(k).equals("each"))));
      });
    }
    return found;
  }

  /** The first instruction of the body of the loop whose code goes from one place to its last jump back. */
  private static int body(byte[] code, int from, int to, boolean each) {
    // The test is at the end: a turn starts where it jumps to.
    if (tests(code, to)) return from;
    int at = from;
    for (int pc = from; pc < to; pc += size(code, pc)) {
      if (tests(code, pc) && (target(code, pc) < from || target(code, pc) > to)) at = pc + size(code, pc);
    }
    if (!each) return at;
    // The variable of an enhanced for receives its element first.
    while (!stores(code, at)) at += size(code, at);
    return at + size(code, at);
  }

  private static int line(TreeMap<Long, Integer> lines, int pc) {
    var at = lines.floorEntry((long) pc);
    return at == null ? 0 : at.getValue();
  }

  // ---------------------------------------------------------------- the instructions of the JVM, by their number

  private static int op(byte[] code, int pc) { return code[pc] & 0xff; }

  /** A jump that depends on a value: the ones of if, and ifnull and ifnonnull. */
  private static boolean tests(byte[] code, int pc) { return op(code, pc) >= 153 && op(code, pc) <= 166 || op(code, pc) == 198 || op(code, pc) == 199; }

  private static boolean jumps(byte[] code, int pc) { return tests(code, pc) || op(code, pc) == 167; }

  private static int target(byte[] code, int pc) { return pc + (short) (op(code, pc + 1) << 8 | op(code, pc + 2)); }

  private static boolean stores(byte[] code, int pc) {
    int op = op(code, pc) == 196 ? op(code, pc + 1) : op(code, pc);
    return op >= 54 && op <= 78;
  }

  /** The variable where an instruction stores a reference, or -1 when it does something else. */
  static int stored(byte[] code, int pc) { return variable(code, pc, 58, 75); }

  /** The variable an instruction loads a reference from, or -1. */
  static int loaded(byte[] code, int pc) { return variable(code, pc, 25, 42); }

  /** These instructions have a form that says its variable, and one for each of the first four. */
  private static int variable(byte[] code, int pc, int any, int first) {
    int op = op(code, pc);
    if (op == 196 && op(code, pc + 1) == any) return op(code, pc + 2) << 8 | op(code, pc + 3);
    return op == any ? op(code, pc + 1) : op >= first && op < first + 4 ? op - first : -1;
  }

  private static int number(byte[] code, int at) { return op(code, at) << 24 | op(code, at + 1) << 16 | op(code, at + 2) << 8 | op(code, at + 3); }

  /** How many bytes an instruction takes, with its operands. */
  static int size(byte[] code, int pc) {
    int op = op(code, pc), aligned = (pc / 4 + 1) * 4;
    return switch (op) {
      case 16, 18, 21, 22, 23, 24, 25, 54, 55, 56, 57, 58, 169, 188 -> 2;
      case 17, 19, 20, 132, 178, 179, 180, 181, 182, 183, 184, 187, 189, 192, 193 -> 3;
      case 197 -> 4;
      case 185, 186, 200, 201 -> 5;
      case 196 -> op(code, pc + 1) == 132 ? 6 : 4;
      case 170 -> aligned - pc + 12 + 4 * (number(code, aligned + 8) - number(code, aligned + 4) + 1);
      case 171 -> aligned - pc + 8 + 8 * number(code, aligned + 4);
      default -> jumps(code, pc) || op == 168 ? 3 : 1;
    };
  }
}

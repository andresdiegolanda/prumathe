package course.lab;

import java.io.IOException;
import java.io.PrintStream;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.stream.DoubleStream;
import java.util.stream.IntStream;
import java.util.stream.LongStream;
import java.util.stream.Stream;

/**
 * What a program rewritten by {@link Evaluator} calls: every part of an expression goes through
 * here with its number, is written down in the order it was evaluated, and goes on as it was. One
 * method per primitive type, so that the type of each part does not change.
 *
 * <p>v is a part that has a value; w is a part that also leaves a value in a variable, which it
 * reads right after; again and turn say where a loop that never leaves its line starts each turn.
 *
 * <p>A program rewritten by {@link Pipes} calls the rest: pass is a station put between two of a
 * stream, end and run go around its terminal operation, and start counts what the program prints.
 */
public final class Tape {
  private static final PrintStream OUT = open();

  private Tape() {}

  private static PrintStream open() {
    try {
      return new PrintStream(Files.newOutputStream(Path.of(System.getProperty("lab.tape"))), true, StandardCharsets.US_ASCII);
    } catch (IOException e) {
      throw new IllegalStateException(e);
    }
  }

  public static byte v(int id, byte x) { note(id, x, null); return x; }
  public static short v(int id, short x) { note(id, x, null); return x; }
  public static char v(int id, char x) { note(id, x, null); return x; }
  public static int v(int id, int x) { note(id, x, null); return x; }
  public static long v(int id, long x) { note(id, x, null); return x; }
  public static float v(int id, float x) { note(id, x, null); return x; }
  public static double v(int id, double x) { note(id, x, null); return x; }
  public static boolean v(int id, boolean x) { note(id, x, null); return x; }
  // A wrapper has its own methods too: in a ?: that mixes it with a primitive, a generic one would make the whole expression a reference.
  public static Byte v(int id, Byte x) { note(id, x, null); return x; }
  public static Short v(int id, Short x) { note(id, x, null); return x; }
  public static Character v(int id, Character x) { note(id, x, null); return x; }
  public static Integer v(int id, Integer x) { note(id, x, null); return x; }
  public static Long v(int id, Long x) { note(id, x, null); return x; }
  public static Float v(int id, Float x) { note(id, x, null); return x; }
  public static Double v(int id, Double x) { note(id, x, null); return x; }
  public static Boolean v(int id, Boolean x) { note(id, x, null); return x; }
  public static <T> T v(int id, T x) { note(id, x, null); return x; }

  public static byte w(int id, byte x, byte now) { note(id, x, show(now)); return x; }
  public static short w(int id, short x, short now) { note(id, x, show(now)); return x; }
  public static char w(int id, char x, char now) { note(id, x, show(now)); return x; }
  public static int w(int id, int x, int now) { note(id, x, show(now)); return x; }
  public static long w(int id, long x, long now) { note(id, x, show(now)); return x; }
  public static float w(int id, float x, float now) { note(id, x, show(now)); return x; }
  public static double w(int id, double x, double now) { note(id, x, show(now)); return x; }
  public static boolean w(int id, boolean x, boolean now) { note(id, x, show(now)); return x; }
  public static Byte w(int id, Byte x, Byte now) { note(id, x, show(now)); return x; }
  public static Short w(int id, Short x, Short now) { note(id, x, show(now)); return x; }
  public static Character w(int id, Character x, Character now) { note(id, x, show(now)); return x; }
  public static Integer w(int id, Integer x, Integer now) { note(id, x, show(now)); return x; }
  public static Long w(int id, Long x, Long now) { note(id, x, show(now)); return x; }
  public static Float w(int id, Float x, Float now) { note(id, x, show(now)); return x; }
  public static Double w(int id, Double x, Double now) { note(id, x, show(now)); return x; }
  public static Boolean w(int id, Boolean x, Boolean now) { note(id, x, show(now)); return x; }
  public static <T> T w(int id, T x, T now) { note(id, x, show(now)); return x; }

  /** The test of a loop that has all its code in one line: when it lets another turn in, that is written down too. */
  public static boolean again(int line, boolean x) {
    if (x) turn(line);
    return x;
  }

  /** Another turn of such a loop starts. */
  public static void turn(int line) { OUT.print("t " + line + "\n"); }

  private static void note(int id, Object x, String now) {
    OUT.print(id + " " + URLEncoder.encode(show(x), StandardCharsets.UTF_8) + (now == null ? "" : " " + URLEncoder.encode(now, StandardCharsets.UTF_8)) + "\n");
  }

  // ---------------------------------------------------------------- what travels through a stream

  /** What each station has let out since its pipeline started. */
  private static final Map<Integer, List<Object>> SEEN = new HashMap<>();
  private static int printed;
  private static boolean quiet;

  /** From here on, what the program prints is counted, and thrown away while an operation is asked again. */
  public static void start() {
    PrintStream out = System.out;
    System.setOut(new PrintStream(new java.io.OutputStream() {
      @Override
      public void write(int b) {
        if (quiet) return;
        out.write(b);
        out.flush();
        printed++;
      }
    }, true, StandardCharsets.UTF_8));
  }

  public static void pass(int id, Object x) {
    if (quiet) return;
    SEEN.computeIfAbsent(id, k -> new ArrayList<>()).add(x);
    log("e", "" + id, tag(x), "" + printed);
  }

  public static <T, R> R end(int id, int from, boolean grows, Stream<T> s, Function<Stream<T>, R> f) {
    return ended(id, from, grows, s, f, seen -> {
      @SuppressWarnings("unchecked")
      List<T> list = (List<T>) seen;
      return list.stream();
    });
  }

  public static <R> R endInt(int id, int from, boolean grows, IntStream s, Function<IntStream, R> f) {
    return ended(id, from, grows, s, f, seen -> seen.stream().mapToInt(x -> (Integer) x));
  }

  public static <R> R endLong(int id, int from, boolean grows, LongStream s, Function<LongStream, R> f) {
    return ended(id, from, grows, s, f, seen -> seen.stream().mapToLong(x -> (Long) x));
  }

  public static <R> R endDouble(int id, int from, boolean grows, DoubleStream s, Function<DoubleStream, R> f) {
    return ended(id, from, grows, s, f, seen -> seen.stream().mapToDouble(x -> (Double) x));
  }

  public static <T> void run(int id, int from, Stream<T> s, Consumer<Stream<T>> f) { ran(id, s, f); }
  public static void runInt(int id, int from, IntStream s, Consumer<IntStream> f) { ran(id, s, f); }
  public static void runLong(int id, int from, LongStream s, Consumer<LongStream> f) { ran(id, s, f); }
  public static void runDouble(int id, int from, DoubleStream s, Consumer<DoubleStream> f) { ran(id, s, f); }

  private static <S> void ran(int id, S s, Consumer<S> f) {
    ended(id, -1, false, s, x -> {
      f.accept(x);
      return null;
    }, null);
  }

  private static <S, R> R ended(int id, int from, boolean grows, S s, Function<S, R> f, Function<List<Object>, S> first) {
    SEEN.clear();
    log("s", "" + id);
    try {
      R result = f.apply(s);
      if (first != null) log("r", json(result));
      return result;
    } catch (RuntimeException | Error x) {
      log("f", x.getClass().getName() + (x.getMessage() == null ? "" : ": " + x.getMessage()));
      throw x;
    } finally {
      // The same operation over the first element that got here, over the first two, and so on.
      if (grows) {
        quiet = true;
        List<Object> seen = SEEN.getOrDefault(from, List.of());
        for (int n = 1; n <= seen.size(); n++) {
          try {
            log("k", json(f.apply(first.apply(seen.subList(0, n)))));
          } catch (RuntimeException x) {
            log("k", "{\"fails\":" + Runner.quote(x.getClass().getSimpleName()) + "}");
          }
        }
        quiet = false;
      }
      log("x");
    }
  }

  private static void log(String... fields) {
    StringBuilder b = new StringBuilder(fields[0]);
    for (int i = 1; i < fields.length; i++) b.append(' ').append(URLEncoder.encode(fields[i], StandardCharsets.UTF_8));
    OUT.print(b.append('\n'));
  }

  /** A result as JSON: a map with its keys in its order, a collection with its elements, or a text. */
  private static String json(Object x) {
    if (x instanceof Map<?, ?> map) {
      List<String> all = new ArrayList<>();
      map.forEach((k, v) -> all.add("[" + Runner.quote(tag(k)) + "," + json(v) + "]"));
      return "{\"map\":[" + String.join(",", all) + "]}";
    }
    if (x instanceof Collection<?> list) {
      List<String> all = new ArrayList<>();
      for (Object one : list) all.add(Runner.quote(tag(one)));
      return "{\"list\":[" + String.join(",", all) + "]}";
    }
    return Runner.quote(tag(x));
  }

  /** An element in a few characters: a record goes by its first component, as a book goes by its title. */
  static String tag(Object x) {
    if (x instanceof Record r && r.getClass().getRecordComponents().length > 0) {
      try {
        var get = r.getClass().getRecordComponents()[0].getAccessor();
        get.setAccessible(true);
        return String.valueOf(get.invoke(r));
      } catch (ReflectiveOperationException e) {
        throw new IllegalStateException(e);
      }
    }
    if (x != null && x.getClass().isArray()) return x.getClass().getSimpleName();
    return x instanceof String ? show(x) : String.valueOf(x);
  }

  /** A value as the drawing writes it. */
  private static String show(Object x) {
    if (x == null) return "null";
    if (x instanceof String s) return '"' + s.replace("\n", "\\n") + '"';
    if (x instanceof Character c) return "'" + c + "'";
    String type = x.getClass().getName();
    if (x instanceof Number || x instanceof Boolean || x instanceof CharSequence || type.startsWith("java.time.")) return x.toString();
    return x.getClass().getSimpleName();
  }
}

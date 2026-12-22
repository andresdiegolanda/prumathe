package course.lab;

import java.io.IOException;
import java.io.PrintStream;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

/**
 * What a program rewritten by {@link Evaluator} calls: every part of an expression goes through
 * here with its number, is written down in the order it was evaluated, and goes on as it was. One
 * method per primitive type, so that the type of each part does not change.
 *
 * <p>v is a part that has a value; w is a part that also leaves a value in a variable, which it
 * reads right after.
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
  public static <T> T v(int id, T x) { note(id, x, null); return x; }

  public static byte w(int id, byte x, byte now) { note(id, x, show(now)); return x; }
  public static short w(int id, short x, short now) { note(id, x, show(now)); return x; }
  public static char w(int id, char x, char now) { note(id, x, show(now)); return x; }
  public static int w(int id, int x, int now) { note(id, x, show(now)); return x; }
  public static long w(int id, long x, long now) { note(id, x, show(now)); return x; }
  public static float w(int id, float x, float now) { note(id, x, show(now)); return x; }
  public static double w(int id, double x, double now) { note(id, x, show(now)); return x; }
  public static boolean w(int id, boolean x, boolean now) { note(id, x, show(now)); return x; }
  public static <T> T w(int id, T x, T now) { note(id, x, show(now)); return x; }

  private static void note(int id, Object x, String now) {
    OUT.print(id + " " + URLEncoder.encode(show(x), StandardCharsets.UTF_8) + (now == null ? "" : " " + URLEncoder.encode(now, StandardCharsets.UTF_8)) + "\n");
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

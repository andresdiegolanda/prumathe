package course.lab;

import com.sun.jdi.ArrayReference;
import com.sun.jdi.BooleanValue;
import com.sun.jdi.ByteValue;
import com.sun.jdi.Field;
import com.sun.jdi.IntegerValue;
import com.sun.jdi.ObjectReference;
import com.sun.jdi.ReferenceType;
import com.sun.jdi.StringReference;
import com.sun.jdi.Value;
import com.sun.jdi.VirtualMachine;
import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;

/**
 * What the objects that take a program outside it say of themselves, read from their own fields:
 * the streams of java.io, with the one each of them wraps and what waits in its buffer; a Path,
 * with its names; a Locale and a ResourceBundle, with its keys and its parent. And the files that
 * the program has in its folder after each line.
 */
final class Wires {
  private Wires() {}

  /** The fields that lead from a stream to the one it wraps. The ones in the middle are of the JDK, not of the program. */
  private static final Map<String, String[]> OVER = Map.ofEntries(
      Map.entry("java.io.BufferedReader", new String[] {"in"}),
      Map.entry("java.io.BufferedWriter", new String[] {"out"}),
      Map.entry("java.io.PrintWriter", new String[] {"out"}),
      Map.entry("java.io.PrintStream", new String[] {"out"}),
      Map.entry("java.io.InputStreamReader", new String[] {"sd", "in"}),
      Map.entry("java.io.FileReader", new String[] {"sd", "in"}),
      Map.entry("java.io.OutputStreamWriter", new String[] {"se", "out"}),
      Map.entry("java.io.FileWriter", new String[] {"se", "out"}),
      Map.entry("java.io.BufferedInputStream", new String[] {"in"}),
      Map.entry("java.io.BufferedOutputStream", new String[] {"out"}),
      Map.entry("java.io.DataInputStream", new String[] {"in"}),
      Map.entry("java.io.DataOutputStream", new String[] {"out"}),
      Map.entry("java.io.ObjectOutputStream", new String[] {"bout", "out"}),
      Map.entry("java.io.ObjectInputStream", new String[] {"bin", "in", "in"}));
  private static final Set<String> ENDS = Set.of("java.io.FileInputStream", "java.io.FileOutputStream", "java.io.ByteArrayInputStream", "java.io.ByteArrayOutputStream", "java.io.StringReader", "java.io.StringWriter");

  /** What an object says, as the inside of a JSON object, or null when it is not one of these. */
  static String describe(ObjectReference object, String type, Tracer tracer, Deque<ObjectReference> todo) {
    if (OVER.containsKey(type) || ENDS.contains(type)) return stream(object, type, tracer, todo);
    if (type.equals("sun.nio.fs.UnixPath")) return "\"type\":\"Path\",\"path\":" + Runner.quote(new String(bytes(get(object, "path"), -1), StandardCharsets.UTF_8));
    if (type.startsWith("java.util.stream.ReferencePipeline")) return "\"type\":\"Stream\"";
    if (type.equals("java.util.Locale")) return "\"type\":\"Locale\",\"text\":" + Runner.quote(locale(object));
    if (type.equals("java.util.PropertyResourceBundle")) {
      Map<String, String> keys = new TreeMap<>();
      ArrayReference table = (ArrayReference) get((ObjectReference) get(object, "lookup"), "table");
      for (Value first : table.getValues()) {
        for (ObjectReference node = (ObjectReference) first; node != null; node = (ObjectReference) get(node, "next")) {
          keys.put(((StringReference) get(node, "key")).value(), ((StringReference) get(node, "value")).value());
        }
      }
      List<String> all = new ArrayList<>();
      keys.forEach((k, v) -> all.add("[" + Runner.quote(k) + "," + Runner.quote(v) + "]"));
      Value parent = get(object, "parent");
      return "\"type\":\"ResourceBundle\",\"bundle\":{\"name\":" + Runner.quote(text(object, "name")) + ",\"locale\":" + Runner.quote(locale((ObjectReference) get(object, "locale"))) + ",\"parent\":" + (parent == null ? "null" : Runner.quote(tracer.value(parent, todo))) + ",\"keys\":[" + String.join(",", all) + "]}";
    }
    return null;
  }

  private static String stream(ObjectReference object, String type, Tracer tracer, Deque<ObjectReference> todo) {
    StringBuilder b = new StringBuilder("\"type\":").append(Runner.quote(Tracer.simple(type))).append(",\"io\":{");
    boolean closed = false;
    int held = 0;
    if (OVER.containsKey(type)) {
      ObjectReference over = object;
      for (String step : OVER.get(type)) {
        // The decoder and the encoder of the JDK say themselves whether they were closed.
        if (over != object && get(over, "closed") instanceof BooleanValue v && v.value()) closed = true;
        over = over == null ? null : (ObjectReference) get(over, step);
      }
      closed |= over == null || get(object, "closed") instanceof BooleanValue v && v.value();
      b.append("\"over\":").append(over == null ? "null" : Runner.quote(tracer.value(over, todo))).append(',');
      if (type.endsWith("BufferedReader")) held = number(object, "nChars") - number(object, "nextChar");
      if (type.endsWith("BufferedWriter")) held = number(object, "nextChar");
      if (type.endsWith("BufferedInputStream")) held = number(object, "count") - number(object, "pos");
      if (type.endsWith("BufferedOutputStream")) held = number(object, "count");
      if (type.contains("Print") && get(object, "trouble") instanceof BooleanValue v && v.value()) b.append("\"trouble\":true,");
    } else {
      closed = get(object, "closed") instanceof BooleanValue v && v.value() || type.endsWith("StringReader") && get(object, "str") == null;
      if (type.contains("File")) b.append("\"file\":").append(Runner.quote(text(object, "path"))).append(',');
      if (type.endsWith("ByteArrayInputStream")) held = number(object, "count") - number(object, "pos");
      if (type.endsWith("ByteArrayOutputStream")) {
        byte[] all = bytes(get(object, "buf"), number(object, "count"));
        String sent = Sent.read(all);
        b.append("\"size\":").append(all.length).append(',');
        if (sent != null) b.append("\"sent\":").append(sent).append(',');
        // Bytes that no ObjectOutputStream began are told as a text, when they are one: the ones of a number are not.
        else if (all.length > 0 && !Sent.begins(all) && written(all) && !text(all).equals("null")) b.append("\"text\":").append(text(all)).append(',');
      }
    }
    return b.append("\"held\":").append(Math.max(0, held)).append(",\"closed\":").append(closed).append('}').toString();
  }

  /** The default Locale of the program: the one a search of bundles goes back to. Null before anybody asks for one. */
  static String fallback(VirtualMachine machine) {
    for (ReferenceType type : machine.classesByName("java.util.Locale")) {
      if (type.isInitialized() && type.getValue(type.fieldByName("defaultLocale")) instanceof ObjectReference locale) return locale(locale);
    }
    return null;
  }

  private static String locale(ObjectReference locale) {
    ObjectReference base = (ObjectReference) get(locale, "baseLocale");
    String language = text(base, "language"), region = text(base, "region");
    return region.isEmpty() ? language : language + "_" + region;
  }

  /** The folder of a program: each file with its text, or with null when it is not text, and each folder. */
  static String files(Path root) throws Exception {
    List<String> all = new ArrayList<>();
    try (var walk = Files.walk(root)) {
      for (Path p : walk.filter(p -> !p.equals(root)).sorted().toList()) {
        String name = root.relativize(p).toString();
        if (name.endsWith(".in")) continue;
        all.add("[" + Runner.quote(name) + "," + (Files.isDirectory(p) ? "\"dir\"]" : "\"file\"," + text(Files.readAllBytes(p)) + "]"));
      }
    }
    return "[" + String.join(",", all) + "]";
  }

  private static String text(byte[] bytes) {
    if (bytes.length > 400) return "null";
    try {
      return Runner.quote(StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(bytes)).toString());
    } catch (CharacterCodingException binary) {
      return "null";
    }
  }

  /** Whether some bytes can be a text: none of them is a control character, except the ones that end a line and the tab. */
  private static boolean written(byte[] all) {
    for (byte b : all) if (b >= 0 && b < 32 && b != '\n' && b != '\r' && b != '\t') return false;
    return true;
  }

  private static byte[] bytes(Value array, int size) {
    ArrayReference a = (ArrayReference) array;
    byte[] all = new byte[size < 0 ? a.length() : size];
    List<Value> values = a.length() == 0 ? List.of() : a.getValues();
    for (int i = 0; i < all.length; i++) all[i] = ((ByteValue) values.get(i)).value();
    return all;
  }

  private static Value get(ObjectReference object, String name) {
    if (object == null) return null;
    Field field = object.referenceType().fieldByName(name);
    return field == null ? null : object.getValue(field);
  }

  private static int number(ObjectReference object, String name) { return get(object, name) instanceof IntegerValue i ? i.value() : 0; }

  private static String text(ObjectReference object, String name) { return get(object, name) instanceof StringReference s ? s.value() : ""; }
}

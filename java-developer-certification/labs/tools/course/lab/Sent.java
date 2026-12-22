package course.lab;

import java.io.ByteArrayInputStream;
import java.io.DataInputStream;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

/**
 * Reads the bytes that an ObjectOutputStream wrote and says which objects travel in them, in their
 * order, with the values of their fields. An object that was already there travels as a mark: the
 * number of the first time. It follows the grammar of the protocol of the serialization of Java,
 * for classes without a writeObject of their own, arrays, enums and Strings.
 */
final class Sent {
  /** A class as the bytes describe it. */
  private static final class Type {
    String name;
    int flags;
    final List<String[]> fields = new ArrayList<>();
    Type parent;
  }

  private final DataInputStream in;
  /** What each handle is, in the order in which the bytes gave them: a class, a text, or the place of an object. */
  private final List<Object> handles = new ArrayList<>();
  private final List<String> objects = new ArrayList<>();

  private Sent(byte[] bytes) { in = new DataInputStream(new ByteArrayInputStream(bytes)); }

  /** The objects of the bytes, as JSON, or null when they are not a whole stream of objects. */
  static String read(byte[] bytes) {
    try {
      Sent sent = new Sent(bytes);
      if (sent.in.readUnsignedShort() != 0xaced || sent.in.readUnsignedShort() != 5) return null;
      while (sent.in.available() > 0) sent.value(sent.in.readUnsignedByte());
      return "[" + String.join(",", sent.objects) + "]";
    } catch (IOException | IndexOutOfBoundsException | IllegalStateException halfway) {
      return null;
    }
  }

  /** One value: null, a text in its quotes, or # and the place of an object. */
  private String value(int code) throws IOException {
    switch (code) {
      case 0x70 -> { return "null"; }
      case 0x71 -> {
        Object known = handles.get(in.readInt() - 0x7e0000);
        return known instanceof Integer place ? "#" + place : "\"" + known + "\"";
      }
      case 0x74 -> {
        String text = in.readUTF();
        handles.add(text);
        return "\"" + text + "\"";
      }
      case 0x73 -> {
        Type type = type(in.readUnsignedByte());
        int place = place(type.name);
        List<String> fields = new ArrayList<>();
        data(type, fields);
        objects.set(place, "{\"type\":" + Runner.quote(Tracer.simple(type.name)) + ",\"fields\":[" + String.join(",", fields) + "]}");
        return "#" + place;
      }
      case 0x7e -> {
        Type type = type(in.readUnsignedByte());
        int place = place(type.name);
        String name = value(in.readUnsignedByte());
        objects.set(place, "{\"type\":" + Runner.quote(Tracer.simple(type.name)) + ",\"fields\":[[\"name\"," + Runner.quote(name) + "]]}");
        return "#" + place;
      }
      case 0x75 -> {
        Type type = type(in.readUnsignedByte());
        int place = place(type.name), size = in.readInt();
        List<String> items = new ArrayList<>();
        for (int i = 0; i < size; i++) items.add("[\"" + i + "\"," + Runner.quote(field(type.name.charAt(1))) + "]");
        objects.set(place, "{\"type\":" + Runner.quote(Runner.arrayName(type.name)) + ",\"fields\":[" + String.join(",", items) + "]}");
        return "#" + place;
      }
      default -> throw new IllegalStateException("code " + code);
    }
  }

  private int place(String name) {
    handles.add(objects.size());
    objects.add(name);
    return objects.size() - 1;
  }

  private Type type(int code) throws IOException {
    if (code == 0x70) return null;
    if (code == 0x71) return (Type) handles.get(in.readInt() - 0x7e0000);
    if (code != 0x72) throw new IllegalStateException("class " + code);
    Type type = new Type();
    type.name = in.readUTF();
    in.readLong();
    handles.add(type);
    type.flags = in.readUnsignedByte();
    int fields = in.readUnsignedShort();
    for (int i = 0; i < fields; i++) {
      String kind = String.valueOf((char) in.readUnsignedByte()), name = in.readUTF();
      if (kind.equals("L") || kind.equals("[")) value(in.readUnsignedByte());
      type.fields.add(new String[] {kind, name});
    }
    if (in.readUnsignedByte() != 0x78) throw new IllegalStateException("annotated class");
    type.parent = type(in.readUnsignedByte());
    return type;
  }

  /** The values of an object, the ones of its superclasses first. */
  private void data(Type type, List<String> fields) throws IOException {
    if (type.parent != null) data(type.parent, fields);
    if (type.flags != 2) throw new IllegalStateException("a class that writes itself");
    for (String[] f : type.fields) fields.add("[" + Runner.quote(f[1]) + "," + Runner.quote(field(f[0].charAt(0))) + "]");
  }

  private String field(char kind) throws IOException {
    return switch (kind) {
      case 'I' -> String.valueOf(in.readInt());
      case 'J' -> String.valueOf(in.readLong());
      case 'S' -> String.valueOf(in.readShort());
      case 'B' -> String.valueOf(in.readByte());
      case 'Z' -> String.valueOf(in.readBoolean());
      case 'C' -> "'" + in.readChar() + "'";
      case 'D' -> String.valueOf(in.readDouble());
      case 'F' -> String.valueOf(in.readFloat());
      default -> value(in.readUnsignedByte());
    };
  }
}

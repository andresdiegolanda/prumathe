import java.io.*;

public class Main
    implements Serializable {
  transient String a = "A";
  String b = "B";
  public static void main(String[] args)
      throws Exception {
    var out = new ByteArrayOutputStream();
    new ObjectOutputStream(out)
        .writeObject(new Main());
    var in = new ByteArrayInputStream(
        out.toByteArray());
    var m = (Main) new
      ObjectInputStream(in).readObject();
    System.out.println(m.a + m.b);
  }
}

import java.io.*;
public class Main
    implements Serializable {
  transient String a = "A";
  transient boolean on = true;
  public static void main(String[] args)
      throws Exception {
    var m = new Main();
    var out = new ByteArrayOutputStream();
    new ObjectOutputStream(out)
        .writeObject(m);
    var in = new ByteArrayInputStream(
        out.toByteArray());
    m = (Main) new
      ObjectInputStream(in).readObject();
    System.out.println(m.a + " " + m.on);
  } }

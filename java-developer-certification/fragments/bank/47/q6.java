import java.io.*;
public class Main
    implements Serializable {
  static int s = 1; int n = 1;
  public static void main(String[] args)
      throws Exception {
    var m = new Main();
    var out = new ByteArrayOutputStream();
    var o = new ObjectOutputStream(out);
    o.writeObject(m); o.close();
    m.n = s = 9;
    var in = new ByteArrayInputStream(
        out.toByteArray());
    m = (Main) new
      ObjectInputStream(in).readObject();
    System.out.println(s + " " + m.n); } }

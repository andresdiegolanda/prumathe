import java.io.*;
public class LeftOut
    implements Serializable {
  transient int n = 7;
  public static void main(String[] args)
      throws Exception {
    var a = new LeftOut();
    var out = new ByteArrayOutputStream();
    var o = new ObjectOutputStream(out);
    o.writeObject(a); o.close();
    var in = new ByteArrayInputStream(
        out.toByteArray());
    var b = (LeftOut) new
      ObjectInputStream(in).readObject();
    System.out.println(b.n);
  }
}

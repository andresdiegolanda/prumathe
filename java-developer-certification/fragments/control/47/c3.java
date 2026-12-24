import java.io.*;

public class Main
    implements Serializable {
  Main() { System.out.print("new "); }
  public static void main(String[] args)
      throws Exception {
    var out = new ByteArrayOutputStream();
    var o = new ObjectOutputStream(out);
    o.writeObject(new Main()); o.close();
    var in = new ByteArrayInputStream(
        out.toByteArray());
    new ObjectInputStream(in)
        .readObject();
    System.out.println("end");
  }
}

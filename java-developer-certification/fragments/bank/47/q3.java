import java.io.*;
class A { A() { System.out.print("A "); }}
public class Main extends A
    implements Serializable {
  Main() { System.out.print("Main "); }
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

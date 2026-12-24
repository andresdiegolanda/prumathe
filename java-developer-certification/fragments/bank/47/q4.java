import java.io.*;
class A { A(int n) { } }
public class Main extends A
    implements Serializable {
  Main() { super(5); }
  public static void main(String[] args)
      throws Exception {
    var out = new ByteArrayOutputStream();
    var o = new ObjectOutputStream(out);
    o.writeObject(new Main()); o.close();
    System.out.print("sent ");
    var in = new ByteArrayInputStream(
        out.toByteArray());
    new ObjectInputStream(in)
        .readObject();
    System.out.println("read"); } }

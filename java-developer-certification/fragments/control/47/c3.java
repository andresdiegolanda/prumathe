import java.io.*;

public class Main
    implements Serializable {
  Main() { System.out.print("new "); }
  public static void main(String[] args)
      throws Exception {
    var out = new ByteArrayOutputStream();
    new ObjectOutputStream(out)
        .writeObject(new Main());
    var in = new ByteArrayInputStream(
        out.toByteArray());
    new ObjectInputStream(in)
        .readObject();
    System.out.println("end");
  }
}

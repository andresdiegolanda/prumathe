import java.io.*;
class Up {
  Up() { System.out.print("Up "); } }
public class OnlyAbove extends Up
    implements Serializable {
  public static void main(String[] args)
      throws Exception {
    var out = new ByteArrayOutputStream();
    new ObjectOutputStream(out)
        .writeObject(new OnlyAbove());
    System.out.println("now it reads");
    var in = new ByteArrayInputStream(
        out.toByteArray());
    new ObjectInputStream(in)
        .readObject();
  }
}

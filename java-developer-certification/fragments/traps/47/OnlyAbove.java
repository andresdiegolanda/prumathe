import java.io.*;
class Up {
  Up() { System.out.print("Up "); } }
public class OnlyAbove extends Up
    implements Serializable {
  public static void main(String[] args)
      throws Exception {
    var out = new ByteArrayOutputStream();
    var o = new ObjectOutputStream(out);
    o.writeObject(new OnlyAbove());
    o.close();
    System.out.println("now it reads");
    var in = new ByteArrayInputStream(
        out.toByteArray());
    new ObjectInputStream(in)
        .readObject(); } }

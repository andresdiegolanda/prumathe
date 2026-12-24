import java.io.*;
public class NotReady
    implements Serializable {
  Object x = new Object();
  public static void main(String[] args)
      throws Exception {
    var m = new NotReady();
    var out = new ObjectOutputStream(
        new ByteArrayOutputStream());
    out.writeObject(m);
  }
}

import java.io.*;
public class AnotherOne {
  public static void main(String[] args)
      throws Exception {
    int[] a = {7};
    var out = new ByteArrayOutputStream();
    new ObjectOutputStream(out)
        .writeObject(a);
    var in = new ByteArrayInputStream(
        out.toByteArray());
    var b = new ObjectInputStream(in)
        .readObject();
    System.out.println(b == a);
  }
}

import java.io.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    int[] a = {7};
    var out = new ByteArrayOutputStream();
    var o = new ObjectOutputStream(out);
    o.writeObject(new int[][] {a, a});
    o.close();
    var in = new ByteArrayInputStream(
        out.toByteArray());
    var b = (int[][]) new
      ObjectInputStream(in).readObject();
    System.out.println((b[0] == b[1])
        + " " + (b[0] == a));
  }
}

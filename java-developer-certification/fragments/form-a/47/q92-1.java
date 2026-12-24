import java.io.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    int[] m = {1};
    var b = new ByteArrayOutputStream();
    var out = new ObjectOutputStream(b);
    out.writeObject(m);
    m[0] = 2;
    out.writeObject(m); out.close();
    var in = new ObjectInputStream(
        new ByteArrayInputStream(
            b.toByteArray()));
    var x = (int[]) in.readObject();
    var y = (int[]) in.readObject();
    System.out.println(x[0] + " " + y[0]
        + " " + (x == y)); } }

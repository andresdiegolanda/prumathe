import java.io.*;

public class Main {
  public static void main(String[] args)
      throws IOException {
    var in = new ByteArrayOutputStream();
    var o = new BufferedOutputStream(in);
    o.write(65);
    o.write(66);
    System.out.println(in.size());
  }
}

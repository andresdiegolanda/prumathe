import java.io.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var s = InputStream.nullInputStream();
    var b = new BufferedInputStream(s);
    b.close();
    System.out.println(s.read());
  }
}

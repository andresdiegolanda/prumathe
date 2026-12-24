import java.io.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    byte[] all = "abcde".getBytes();
    var in =
        new ByteArrayInputStream(all);
    var out = new ByteArrayOutputStream();
    var box = new byte[3];
    while (in.read(box) != -1) {
      out.write(box);
    }
    System.out.println(out);
  }
}

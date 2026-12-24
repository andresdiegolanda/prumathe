import java.io.*;
public class OuterCloses {
  public static void main(String[] args)
      throws Exception {
    var s = InputStream.nullInputStream();
    new DataInputStream(s).close();
    s.read();
  }
}

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;

public class Charsets {
  public static void main(String[] args) throws IOException {
    byte[] bytes = "año".getBytes(StandardCharsets.UTF_8);
    System.out.println(bytes.length + " bytes");
    System.out.println(read(bytes, StandardCharsets.UTF_8) + " characters in UTF-8");
    System.out.println(read(bytes, StandardCharsets.ISO_8859_1) + " characters in ISO-8859-1");
  }

  static int read(byte[] bytes, Charset charset) throws IOException {
    var in = new InputStreamReader(new ByteArrayInputStream(bytes), charset);
    int n = 0;
    while (in.read() != -1) n++;
    return n;
  }
}

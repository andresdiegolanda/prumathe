import java.io.*;
import java.nio.file.*;
public class Save implements Serializable {
  static int made = 1;
  int pages = 310;
  transient int mark = 40;
  public static void main(String[] args)
      throws Exception {
    var book = new Save();
    var bytes = new ByteArrayOutputStream();
    var out = new ObjectOutputStream(bytes);
    out.writeObject(book); out.close();
    Path p = Path.of("book.ser");
    Files.write(p, bytes.toByteArray());
  }
}

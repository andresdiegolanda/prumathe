import java.io.IOException;
import java.nio.file.*;

public class TouchTwice {
  public static void main(String[] args)
      throws IOException {
    Path a = Path.of("a.txt");
    Path b = Path.of("b.txt");
    Files.writeString(a, "sol");
    Files.writeString(b, "luna");
    Files.copy(a, b);
  }
}

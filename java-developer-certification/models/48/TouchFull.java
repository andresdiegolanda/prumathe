import java.io.IOException;
import java.nio.file.*;

public class TouchFull {
  public static void main(String[] args)
      throws IOException {
    Path box = Path.of("box");
    Path a = box.resolve("a.txt");
    Files.createDirectory(box);
    Files.writeString(a, "sol");
    Files.delete(box);
  }
}

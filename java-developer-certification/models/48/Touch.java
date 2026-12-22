import java.io.IOException;
import java.nio.file.*;

public class Touch {
  public static void main(String[] args)
      throws IOException {
    Path box = Path.of("box");
    Path a = box.resolve("a.txt");
    Files.createDirectory(box);
    Files.writeString(a, "sol");
    Files.copy(a, box.resolve("b.txt"));
    Files.move(a, Path.of("c.txt"));
    Files.delete(box.resolve("b.txt"));
    Files.delete(box);
  }
}

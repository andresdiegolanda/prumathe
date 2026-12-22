import java.io.IOException;
import java.nio.file.*;

public class WalkList {
  public static void main(String[] args)
      throws IOException {
    Path top = Path.of("books");
    try (var all = Files.list(top)) {
      all.sorted()
          .forEach(System.out::println);
    }
  }
}

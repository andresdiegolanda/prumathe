import java.io.IOException;
import java.nio.file.*;

public class Walk {
  public static void main(String[] args)
      throws IOException {
    Path top = Path.of("books");
    try (var all = Files.walk(top)) {
      all.sorted()
          .forEach(System.out::println);
    }
  }
}

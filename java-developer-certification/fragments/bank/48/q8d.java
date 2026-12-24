import java.nio.file.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    Path box = Path.of("box");
    Files.createDirectories(
        Path.of("box/in"));
    Files.createFile(Path.of("box/in/a"));
    Files.createFile(Path.of("box/b"));
    try (var s = Files.walk(box, 1)
        .filter(Files::isRegularFile)) {
      System.out.println(s.count());
    }
  }
}

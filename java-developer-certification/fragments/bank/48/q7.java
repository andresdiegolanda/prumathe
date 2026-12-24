import java.nio.file.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    Path box = Path.of("box");
    Path in = box.resolve("in");
    Files.createDirectories(in);
    Files.createFile(in.resolve("a"));
    Files.createFile(box.resolve("b"));
    try (var w = Files.walk(box);
         var l = Files.list(box)) {
      System.out.println(w.count()
          + " " + l.count());
    }
  }
}

import java.nio.file.*;
public class HowDeep {
  public static void main(String[] args)
      throws Exception {
    Path b = Path.of("box");
    Path in = b.resolve("in");
    Files.createDirectories(in);
    Files.createFile(in.resolve("a"));
    try (var w = Files.walk(b);
         var l = Files.list(b)) {
      System.out.println(w.count());
      System.out.println(l.count());
    }
  }
}

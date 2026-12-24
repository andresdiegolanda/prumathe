import java.nio.file.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    Path p = Path.of("days");
    Files.writeString(p, "sol\n\nmar\n");
    var all = Files.readAllLines(p);
    System.out.print(all.size() + " ");
    try (var s = Files.lines(p)) {
      System.out.println(s
          .filter(String::isEmpty)
          .count());
    }
  }
}

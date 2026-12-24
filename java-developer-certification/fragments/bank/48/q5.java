import java.nio.file.*;
public class Main {
  public static void main(String[] args) {
    Path p = Path.of("a/b/c");
    p.resolve("d");
    p = p.getParent();
    p.resolve("e");
    System.out.println(p.getNameCount()
        + " " + p.getFileName());
  }
}

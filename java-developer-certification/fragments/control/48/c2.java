import java.nio.file.Path;

public class Main {
  public static void main(String[] args) {
    Path p = Path.of("a");
    p.resolve("b");
    p = p.resolve("/c");
    System.out.println(p.resolve("d"));
  }
}

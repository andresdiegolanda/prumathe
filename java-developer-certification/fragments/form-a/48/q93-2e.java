import java.nio.file.*;
public class Main {
  public static void main(String[] args) {
    Path p = Path.of("/docs/java/io");
    System.out.println(
        p.startsWith("docs/java"));
  }
}

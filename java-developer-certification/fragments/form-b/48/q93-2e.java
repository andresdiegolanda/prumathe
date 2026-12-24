import java.nio.file.*;
public class Main {
  public static void main(String[] args) {
    Path p = Path.of("docs/java");
    Path r =
        p.relativize(Path.of("img"));
    System.out.println(r);
  }
}

import java.nio.file.*;
public class Main {
  public static void main(String[] args) {
    Path p = Path.of("docs/java");
    Path r =
        p.getParent().resolve("img");
    System.out.println(r);
  }
}

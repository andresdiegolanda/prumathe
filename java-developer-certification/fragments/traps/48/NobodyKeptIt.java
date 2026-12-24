import java.nio.file.*;
public class NobodyKeptIt {
  public static void main(String[] args) {
    Path p = Path.of("docs");
    p.resolve("java");
    System.out.println(p);
  }
}

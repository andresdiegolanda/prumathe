import java.nio.file.Path;

public class Main {
  public static void main(String[] args) {
    Path a = Path.of("a/b");
    Path b = Path.of("a/c/d");
    System.out.println(a.relativize(b));
  }
}

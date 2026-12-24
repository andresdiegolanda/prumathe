import java.nio.file.*;
public class Main {
  public static void main(String[] args) {
    Path a = Path.of("a");
    a.relativize(
        Path.of("b").resolve("/c"));
    System.out.println("ok");
  }
}

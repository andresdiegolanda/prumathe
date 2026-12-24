import java.nio.file.*;
public class Main {
  public static void main(String[] args) {
    Path a = Path.of("a");
    a.relativize(
        Path.of("/b"));
    System.out.println("ok");
  }
}

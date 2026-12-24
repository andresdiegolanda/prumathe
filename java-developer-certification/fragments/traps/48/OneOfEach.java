import java.nio.file.*;
public class OneOfEach {
  public static void main(String[] args) {
    Path a = Path.of("docs");
    Path b = Path.of("/img");
    a.relativize(b);
  }
}

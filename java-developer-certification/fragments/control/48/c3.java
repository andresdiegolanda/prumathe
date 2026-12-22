import java.io.IOException;
import java.nio.file.*;

public class Main {
  public static void main(String[] args)
      throws IOException {
    Path p = Path.of("x/../no/./here");
    System.out.println(p.normalize());
    System.out.println(Files.exists(p));
  }
}

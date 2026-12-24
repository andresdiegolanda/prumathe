import java.nio.file.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    Path p = Path.of("nothing");
    p.toAbsolutePath();
    System.out.println("ok");
  }
}

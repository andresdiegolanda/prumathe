import java.nio.file.*;
public class OnlyNames {
  public static void main(String[] args) {
    Path p = Path.of("no/such/..");
    System.out.println(p.normalize());
    System.out.println(Files.exists(p));
  }
}

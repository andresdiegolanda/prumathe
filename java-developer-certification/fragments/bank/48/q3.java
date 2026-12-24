import java.nio.file.*;
public class Main {
  public static void main(String[] args) {
    Path p = Path.of("no/such/../file");
    Path n = p.normalize();
    System.out.println(n.getNameCount());
  }
}

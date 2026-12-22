import java.nio.file.Path;

public class OpsRoot {
  public static void main(String[] args) {
    Path home = Path.of("docs/java");
    Path a = home.resolve("/img/x.png");
    Path b = a.normalize();
    Path c = home.relativize(b);
    System.out.println(c);
  }
}

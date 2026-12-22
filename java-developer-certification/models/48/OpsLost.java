import java.nio.file.Path;

public class OpsLost {
  public static void main(String[] args) {
    Path home = Path.of("docs/java");
    home.resolve("x.png");
    System.out.println(home);
  }
}

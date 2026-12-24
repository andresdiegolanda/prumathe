import java.nio.file.*;
public class StartsAgain {
  public static void main(String[] args) {
    Path a = Path.of("docs");
    Path b = Path.of("/img");
    System.out.println(
        a.resolve(b).equals(b));
  }
}

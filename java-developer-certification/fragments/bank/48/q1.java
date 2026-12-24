import java.nio.file.*;
public class Main {
  public static void main(String[] args) {
    Path a = Path.of("docs/java");
    Path b = a.resolve("/img");
    System.out.println(b.getNameCount()
        + " " + b.isAbsolute());
  }
}

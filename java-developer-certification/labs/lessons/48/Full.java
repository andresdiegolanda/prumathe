import java.io.IOException;
import java.nio.file.DirectoryNotEmptyException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Comparator;

public class Full {
  public static void main(String[] args) throws IOException {
    Path top = Files.createTempDirectory("full");
    Files.writeString(top.resolve("a.txt"), "sol");
    try {
      Files.delete(top);
    } catch (DirectoryNotEmptyException e) {
      System.out.println("not empty");
    }
    try (var all = Files.walk(top)) {
      for (Path p : all.sorted(Comparator.reverseOrder()).toList()) Files.delete(p);
    }
    System.out.println("still there: " + Files.exists(top));
  }
}

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.util.List;

public class Read {
  public static void main(String[] args) throws IOException {
    Path p = Files.createTempFile("days", ".txt");
    Files.write(p, List.of("lunes", "martes", "jueves"));
    System.out.println(Files.readAllLines(p));
    try (var lines = Files.lines(p)) {
      System.out.println(lines.filter(l -> l.startsWith("m")).count());
    }
    Files.delete(p);
    try {
      Files.readString(p);
    } catch (NoSuchFileException e) {
      System.out.println("no such file");
    }
  }
}

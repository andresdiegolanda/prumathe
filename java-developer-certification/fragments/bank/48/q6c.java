import java.nio.file.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    Path box = Path.of("box");
    Path a = box.resolve("a");
    Files.createDirectory(box);
    Files.writeString(a, "sol");
    Files.deleteIfExists(box);
    Files.deleteIfExists(a);
    System.out.println("ok");
  }
}

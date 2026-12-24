import java.nio.file.*;
public class StillFull {
  public static void main(String[] args)
      throws Exception {
    Path box = Path.of("box");
    Files.createDirectory(box);
    Files.createFile(box.resolve("a"));
    Files.delete(box);
  }
}

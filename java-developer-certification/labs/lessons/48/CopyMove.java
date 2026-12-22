import java.io.IOException;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

public class CopyMove {
  public static void main(String[] args) throws IOException {
    Path box = Files.createTempDirectory("box"), a = box.resolve("a.txt"), b = box.resolve("b.txt");
    Files.writeString(a, "sol\n");
    Files.copy(a, b);
    try {
      Files.copy(a, b);
    } catch (FileAlreadyExistsException e) {
      System.out.println("b.txt was already there");
    }
    Files.copy(a, b, StandardCopyOption.REPLACE_EXISTING);
    Files.move(a, box.resolve("c.txt"));
    System.out.println("a " + Files.exists(a) + ", b " + Files.exists(b) + ", c " + Files.exists(box.resolve("c.txt")));
    System.out.println("delete a again: " + Files.deleteIfExists(a));
    System.out.println("b has " + Files.size(b) + " bytes, directory " + Files.isDirectory(b));
  }
}

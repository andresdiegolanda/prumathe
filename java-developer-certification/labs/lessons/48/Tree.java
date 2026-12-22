import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.stream.Stream;

public class Tree {
  public static void main(String[] args) throws IOException {
    Path top = Files.createTempDirectory("tree");
    Files.createDirectories(top.resolve("a/b/c"));
    Files.writeString(top.resolve("a/one.txt"), "1");
    Files.writeString(top.resolve("a/b/two.txt"), "2");
    show("list", top, Files.list(top));
    show("walk", top, Files.walk(top));
    show("walk, two levels", top, Files.walk(top, 2));
    show("find .txt", top, Files.find(top, 9, (p, attributes) -> attributes.isRegularFile()));
  }

  static void show(String name, Path top, Stream<Path> paths) {
    try (paths) {
      System.out.println(name + ": " + paths.map(p -> p.equals(top) ? "." : top.relativize(p).toString()).sorted().toList());
    }
  }
}

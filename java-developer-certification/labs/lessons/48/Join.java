import java.nio.file.Path;

public class Join {
  public static void main(String[] args) {
    Path docs = Path.of("docs");
    System.out.println(docs.resolve("a.txt"));
    System.out.println(docs.resolve("/a.txt"));
    System.out.println(docs.resolveSibling("img"));
    System.out.println(docs.relativize(Path.of("img/x.png")));
    System.out.println(docs);
    System.out.println(docs.relativize(Path.of("/img/x.png")));
  }
}

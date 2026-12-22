import java.nio.file.Path;

public class Paths {
  public static void main(String[] args) {
    Path p = Path.of("/lab/lessons/48/../01/Values.java");
    System.out.println(p.getNameCount() + " names, the last one " + p.getFileName());
    System.out.println("name 1: " + p.getName(1) + ", from 1 to 3: " + p.subpath(1, 3));
    System.out.println("parent: " + p.getParent());
    System.out.println("root: " + p.getRoot() + ", absolute: " + p.isAbsolute());
    System.out.println("normalize: " + p.normalize());
    System.out.println("starts with /lab: " + p.startsWith("/lab") + ", with /la: " + p.startsWith("/la"));
  }
}

import java.nio.file.*;
public class Main {
  public static void main(String[] args) {
    Path a = Path.of("a");
    a.relativize(
        /* here */);
    System.out.println("ok");
  }
}

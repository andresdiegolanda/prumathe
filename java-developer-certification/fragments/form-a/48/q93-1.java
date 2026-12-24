import java.nio.file.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    Path a = Path.of("a");
    Path b = Path.of("b");
    Files.writeString(a, "luna");
    Files.writeString(b, "mar");
    try { Files.copy(a, b); }
    catch (java.io.IOException e) {
      System.out.print("taken ");
    }
    Files.move(b, a, StandardCopyOption
        .REPLACE_EXISTING);
    System.out.println(Files.exists(b)
        + " " + Files.readString(a));
  } }

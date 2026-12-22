import java.io.IOException;
import java.util.concurrent.Callable;
import java.util.function.Supplier;

public class Throws {
  public static void main(String[] args) throws Exception {
    Callable<String> declares = () -> read("");
    Supplier<String> inside = () -> {
      try {
        return read("");
      } catch (IOException e) {
        return "caught inside";
      }
    };
    Supplier<String> bare = () -> read("");
  }

  static String read(String name) throws IOException {
    if (name.isEmpty()) throw new IOException("no name");
    return name;
  }
}

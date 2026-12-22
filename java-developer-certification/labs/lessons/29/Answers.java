import java.io.IOException;

public class Answers {
  public static void main(String[] args) {
    try {
      first("");
    } catch (IOException e) {
      System.out.println("main: " + e.getMessage());
    }
    System.out.println(second(""));
  }

  static void first(String name) throws IOException {
    read(name);
  }

  static String second(String name) {
    try {
      read(name);
      return "read";
    } catch (IOException e) {
      return "second: " + e.getMessage();
    }
  }

  static void read(String name) throws IOException {
    if (name.isEmpty()) throw new IOException("no name");
  }
}

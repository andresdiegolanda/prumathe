import java.io.IOException;

public class Unreported {
  public static void main(String[] args) {
    read("loans.txt");
    try {
      System.out.println("open");
    } catch (IOException e) {
      System.out.println("no file");
    }
    try {
      System.out.println("open");
    } catch (Exception e) {
      System.out.println("something else");
    }
  }

  static void read(String name) throws IOException {
    if (name.isEmpty()) throw new IOException("no name");
  }
}

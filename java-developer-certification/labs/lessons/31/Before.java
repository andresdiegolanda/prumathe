import java.io.IOException;
import java.io.StringReader;

public class Before {
  public static void main(String[] args) throws IOException {
    StringReader page = new StringReader("Dune");
    try (page) {
      System.out.println((char) page.read());
    }
    System.out.println(page.read());
  }
}

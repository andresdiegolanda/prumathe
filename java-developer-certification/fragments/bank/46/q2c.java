import java.io.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var in = new StringReader("ab");
    int n;
    while ((n = in.read()) != -1) {
      char c = n; System.out.print(c);
    }
    System.out.println();
  }
}

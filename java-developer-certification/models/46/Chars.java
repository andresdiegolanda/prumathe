import java.io.*;

public class Chars {
  public static void main(String[] args)
      throws IOException {
    var in = new FileReader("a.txt");
    int one = in.read();
    int two = in.read();
    in.close();
    System.out.println(one + " " + two);
  }
}

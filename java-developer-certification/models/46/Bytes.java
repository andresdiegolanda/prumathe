import java.io.*;

public class Bytes {
  public static void main(String[] args)
      throws IOException {
    var in = new FileInputStream("a.txt");
    int one = in.read();
    int two = in.read();
    int three = in.read();
    in.close();
    System.out.println(one + " " + two
        + " " + three);
  }
}

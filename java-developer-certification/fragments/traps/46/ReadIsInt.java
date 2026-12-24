import java.io.*;
public class ReadIsInt {
  public static void main(String[] args) {
    byte[] b = {-1};
    var in = new ByteArrayInputStream(b);
    int one = in.read(), two = in.read();
    System.out.println(one + " " + two);
  }
}

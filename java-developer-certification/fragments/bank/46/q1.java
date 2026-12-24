import java.io.*;
public class Main {
  public static void main(String[] args) {
    byte[] b = {-1, 5};
    var in = new ByteArrayInputStream(b);
    for (int i = 0; i < 3; i++)
      System.out.print(in.read() + " ");
    System.out.println("end");
  }
}

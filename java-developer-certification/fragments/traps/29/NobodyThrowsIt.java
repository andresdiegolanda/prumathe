import java.io.*;
public class NobodyThrowsIt {
  public static void main(String[] args) {
    int days = 7;
    try {
      days = days * 3;
    } catch (IOException e) {
      days = 0;
    }
    System.out.println(days);
  }
}

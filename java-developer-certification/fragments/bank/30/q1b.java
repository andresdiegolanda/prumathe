import java.io.*;
public class Main {
  public static void main(String[] args) {
    try {
      open();
    } catch (FileNotFoundException e) {
      System.out.println("a");
    }
    catch (FileNotFoundException e) { }
  }
  static void open() throws IOException {
    System.out.println("ok");
  }
}

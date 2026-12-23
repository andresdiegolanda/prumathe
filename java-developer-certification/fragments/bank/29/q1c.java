import java.io.*;
public class Main {
  public static void main(String[] args) {
    try {
      open();
    } catch (Exception e) {
      System.out.println("ok");
    }
  }
  static void open()
      throws FileNotFoundException {
    throw new IOException();
  }
}

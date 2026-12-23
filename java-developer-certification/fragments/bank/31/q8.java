import java.io.*;
public class Main {
  public static void main(String[] args) {
    try (var door = new Door()) {
      System.out.print("body ");
    } catch (IOException e) {
      System.out.print("catch ");
    }
    System.out.println("end");
  }
}
class Door implements AutoCloseable {
  public void close() throws Exception {
    System.out.print("close ");
  }
}

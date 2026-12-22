public class Main {
  public static void main(String[] args) {
    try (var door = new Door()) {
      System.out.println("open");
    } finally {
      System.out.println("bye");
    }
  }
}
class Door implements AutoCloseable {
  public void close() throws Exception {
    System.out.println("close");
  }
}

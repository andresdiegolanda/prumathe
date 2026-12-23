public class Main {
  public static void main(String[] args) {
    try (var door = new Door()) {
      System.out.println("ok");
    }
  }
}
class Door implements AutoCloseable {
  public void close() throws Exception { }
}

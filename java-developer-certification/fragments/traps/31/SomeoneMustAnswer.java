public class SomeoneMustAnswer {
  public static void main(String[] args) {
    try (var door = new Door()) {
      System.out.println("open");
    }
  }
}
class Door implements AutoCloseable {
  public void close() throws Exception { }
}

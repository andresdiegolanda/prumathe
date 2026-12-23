public class WhichOneGetsOut {
  public static void main(String[] args) {
    try (var door = new Door()) {
      throw new RuntimeException("body");
    } catch (RuntimeException e) {
      System.out.println(e.getMessage());
      var other = e.getSuppressed()[0];
      System.out.println(
          other.getMessage());
    }
  }
}
class Door implements AutoCloseable {
  public void close() {
    throw new RuntimeException("close");
  }
}

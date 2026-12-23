public class Doors {
  public static void main(String[] args) {
    try (var a = new Door(1);
         var b = new Door(2)) {
      throw new RuntimeException("body");
    } catch (RuntimeException e) {
      var first = e.getSuppressed()[0];
      System.out.println(first.getMessage());
    } finally {
      System.out.println("finally");
    }
  }
}
class Door implements AutoCloseable {
  int number;
  Door(int n) { number = n; }
  public void close() {
    System.out.println("close " + number);
    throw new RuntimeException("door " + number);
  }
}

public class Main {
  public static void main(String[] args) {
    try (var a = new Door("a");
         var b = new Door(null)) {
      System.out.print("body ");
    } catch (NullPointerException e) {
      System.out.println("catch");
    }
  }
}
class Door implements AutoCloseable {
  int size;
  Door(String s) { size = s.length(); }
  public void close() {
    System.out.print("close ");
  }
}

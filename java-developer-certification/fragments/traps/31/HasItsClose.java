public class HasItsClose {
  public static void main(String[] args) {
    try (var door = new Door()) {
      System.out.println("open");
    }
  }
}
class Door {
  public void close() { }
}

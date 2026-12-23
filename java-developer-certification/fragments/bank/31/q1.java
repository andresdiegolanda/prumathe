public class Main {
  public static void main(String[] args) {
    try (var a = new Door("a ");
         var b = new Door("b ")) {
      System.out.print("body ");
      throw new RuntimeException();
    } catch (RuntimeException e) {
      System.out.println("catch");
    }
  }
}
record Door(String s)
    implements AutoCloseable {
  public void close() {
    System.out.print(s);
  }
}

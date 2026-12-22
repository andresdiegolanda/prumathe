public class ClosingBefore {
  public static void main(String[] args) {
    Shelf a = new Shelf('a');
    Shelf b = new Shelf('b');
    try (b; a) {
      System.out.println("lend");
    } finally {
      System.out.println("bye");
    }
  }
}
record Shelf(char name)
    implements AutoCloseable {
  public void close() {
    System.out.println("close " + name);
  }
}

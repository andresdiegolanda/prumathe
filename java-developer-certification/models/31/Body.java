public class Body {
  public static void main(String[] args) {
    try (Shelf a = new Shelf('a');
         Shelf b = new Shelf('b')) {
      throw new RuntimeException("torn");
    } catch (RuntimeException e) {
      System.out.println(e.getMessage());
    }
  }
}
record Shelf(char name)
    implements AutoCloseable {
  public void close() {
    System.out.println("close " + name);
  }
}

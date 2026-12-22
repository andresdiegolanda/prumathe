public class BodyUses {
  public static void main(String[] args) {
    try (Shelf a = new Shelf('a');
         Shelf b = new Shelf('b')) {
      throw new RuntimeException("torn");
    } catch (RuntimeException e) {
      System.out.println(a.name());
    }
  }
}
record Shelf(char name)
    implements AutoCloseable {
  public void close() {
    System.out.println("close " + name);
  }
}

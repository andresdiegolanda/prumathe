public class HalfOpen {
  public static void main(String[] args) {
    try (Shelf novels = new Shelf("novels"); Shelf maps = new Shelf("")) {
      System.out.println("lending");
    } catch (IllegalArgumentException e) {
      System.out.println("catch: " + e.getMessage());
    }
  }
}

record Shelf(String name) implements AutoCloseable {
  Shelf {
    if (name.isEmpty()) throw new IllegalArgumentException("a shelf with no name");
    System.out.println("open " + name);
  }

  public void close() {
    System.out.println("close " + name);
  }
}

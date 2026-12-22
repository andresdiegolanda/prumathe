public class NotAllowed {
  public static void main(String[] args) {
    try (Shelf shelf = new Shelf("discs")) {
      shelf = null;
    }
    try (Shelf shelf = new Shelf("discs")) {
      System.out.println("lending");
    } finally {
      System.out.println(shelf.name());
    }
    try (String text = "Dune") {
      System.out.println(text);
    }
  }
}

record Shelf(String name) implements AutoCloseable {
  public void close() {}
}

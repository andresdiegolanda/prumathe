public class Carried {
  public static void main(String[] args) {
    try (Shelf novels = new Shelf("novels"); Shelf maps = new Shelf("maps")) {
      throw new IllegalStateException("torn page");
    } catch (IllegalStateException e) {
      System.out.println(e.getMessage());
      for (Throwable t : e.getSuppressed()) System.out.println("  carries: " + t.getMessage());
    }
    try (Shelf novels = new Shelf("novels"); Shelf maps = new Shelf("maps")) {
      System.out.println("nothing wrong here");
    }
  }
}

record Shelf(String name) implements AutoCloseable {
  public void close() {
    throw new IllegalStateException(name + " is stuck");
  }
}

public class Reverse {
  public static void main(String[] args) {
    try (Shelf novels = new Shelf("novels"); Shelf maps = new Shelf("maps"); Shelf discs = null) {
      System.out.println("lending from " + novels.name() + " and " + maps.name());
      throw new IllegalStateException("closed for the day");
    } catch (IllegalStateException e) {
      System.out.println("catch: " + e.getMessage());
    } finally {
      System.out.println("finally");
    }
  }
}

record Shelf(String name) implements AutoCloseable {
  Shelf {
    System.out.println("open " + name);
  }

  public void close() {
    System.out.println("close " + name);
  }
}

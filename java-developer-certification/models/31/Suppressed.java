public class Suppressed {
  public static void main(String[] args) {
    try (Shelf a = new Shelf('a')) {
      throw new RuntimeException("torn");
    } catch (RuntimeException e) {
      System.out.println(e.getMessage()
        + " " + e.getSuppressed().length);
    }
  }
}
record Shelf(char name)
    implements AutoCloseable {
  public void close() {
    throw new RuntimeException("stuck");
  }
}

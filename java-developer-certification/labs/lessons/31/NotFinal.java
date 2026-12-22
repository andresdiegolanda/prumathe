public class NotFinal {
  public static void main(String[] args) {
    Shelf novels = new Shelf("novels");
    novels = new Shelf("maps");
    try (novels) {
      System.out.println("lending");
    }
  }
}

record Shelf(String name) implements AutoCloseable {
  public void close() {}
}

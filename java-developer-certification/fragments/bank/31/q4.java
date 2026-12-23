public class Main {
  public static void main(String[] args) {
    try (var a = new Box(new Error("a"));
        var b = new Box(new Error("b"))) {
      throw new Error("c");
    } catch (Error e) {
      System.out.print(e.getMessage());
      for (var s : e.getSuppressed())
        System.out.print(s.getMessage());
    }
    System.out.println();
  }
}
record Box(Error e)
    implements AutoCloseable {
  public void close() { throw e; }
}

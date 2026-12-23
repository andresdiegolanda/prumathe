public class Main {
  public static void main(String[] args) {
    try (var a = new Box(new Error("a"));
        var b = new Box(new Error("b"))) {
      System.out.print("body ");
    } catch (Error e) {
      System.out.print(e.getMessage());
      int n = e.getSuppressed().length;
      System.out.println(n);
    }
  }
}
record Box(Error e)
    implements AutoCloseable {
  public void close() { throw e; }
}

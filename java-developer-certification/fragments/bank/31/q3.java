public class Main {
  public static void main(String[] args) {
    var out = new Door();
    try (out; var in = new Door()) {
    } catch (RuntimeException e) {
      in.look();
      out.look();
    } finally {
      in.look();
      out.look();
    }
  }
}
class Door implements AutoCloseable {
  void look() { }
  public void close() { }
}

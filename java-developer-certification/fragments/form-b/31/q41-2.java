public class Main {
  public static void main(String[] args) {
    var box = new Box();
    int a = read(box);
    System.out.println(a + " " + box.n);
  }
  static int read(Box box) {
    try (box) {
      return box.n;
    } finally { box.n++; }
  }
}
class Box implements AutoCloseable {
  int n = 7;
  public void close() { n = 0; }
}

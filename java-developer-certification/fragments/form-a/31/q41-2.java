public class Main {
  final Door fixed = new Door();
  Door moving = fixed;
  void use(Door given) {
    Door old = given;
    old = fixed;
    try (/* here */) {
      System.out.println("ok");
    }
  }
  public static void main(String[] args) {
    new Main().use(new Door());
  }
}
class Door implements AutoCloseable {
  public void close() { }
}

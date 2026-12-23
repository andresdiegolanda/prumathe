public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Torn extends Exception { }
class Item {
  void a() { throw new Error(); }
  void b() { throw new Torn(); }
  void c() throws Torn { }
  void d() throws Error { }
  void e() { c(); }
}

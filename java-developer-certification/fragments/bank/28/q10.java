public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Shelf<T> {
  @SafeVarargs
  void a(T... x) { }
  @SafeVarargs
  Shelf(T... x) { }
  @SafeVarargs
  final void b(T[] x) { }
  @SafeVarargs
  final void c(T... x) { }
}

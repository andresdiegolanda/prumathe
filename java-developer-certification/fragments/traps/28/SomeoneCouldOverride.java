public class SomeoneCouldOverride {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Shelf<T> {
  @SafeVarargs
  void all(T... x) { }
}

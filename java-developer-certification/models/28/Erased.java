public class Erased {
  public static void main(String[] args) {
    Box<String> a = new Box<>("Dune");
    Box<Integer> b = new Box<>(310);
    String title = a.value;
    System.out.println(
        a.getClass() == b.getClass());
  }
}

class Box<T> {
  T value;
  Box(T v) { value = v; }
}

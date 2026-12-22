public class RawNot {
  public static void main(String[] args) {
    Box<String> box = new Box<>("Dune");
    Box<String> raw = box;
    raw.value = 310;
    String title = box.value;
    System.out.println(title);
  }
}

class Box<T> {
  T value;
  Box(T v) { value = v; }
}

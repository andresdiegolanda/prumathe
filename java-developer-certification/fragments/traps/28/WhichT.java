public class WhichT {
  public static void main(String[] args) {
    var box = new Box<String>();
    System.out.println(box.one);
  }
}
class Box<T> {
  T one = new T();
}

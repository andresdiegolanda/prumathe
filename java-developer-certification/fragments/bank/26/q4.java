public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
sealed class Item
    permits Book, Comic { }
non-sealed class Book extends Item { }
final class Comic extends Book { }
class Novel extends Book { }

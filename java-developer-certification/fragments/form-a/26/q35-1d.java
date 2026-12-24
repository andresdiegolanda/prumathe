public class Main {
  public static void main(String[] args) {
    System.out.println(days(new Disc()));
  }
  static int days(Item item) {
    return switch (item) {
      case Item i -> 0;
      case Book b -> 21;
      case Disc d -> 7;
    };
  }
}
sealed class Item { }
final class Book extends Item { }
final class Disc extends Item { }

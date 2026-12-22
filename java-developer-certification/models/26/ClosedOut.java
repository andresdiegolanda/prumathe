public class ClosedOut {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.days);
  }
}

sealed class Item permits Book, Map {
  int days = 21;
}
final class Book extends Item { }
final class Map extends Item { }
final class Disc extends Item { }

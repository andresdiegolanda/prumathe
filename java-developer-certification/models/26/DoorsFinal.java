public class DoorsFinal {
  public static void main(String[] args) {
    Item item = new Novel();
    System.out.println(item.days);
  }
}
sealed class Item
    permits Book, Disc, Map {
  int days = 21;
}
final class Book extends Item { }
sealed class Disc extends Item
    permits Audio { }
final class Audio extends Disc { }
non-sealed class Map extends Item { }
class Novel extends Book { }

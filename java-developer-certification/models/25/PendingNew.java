public class PendingNew {
  public static void main(String[] args) {
    Item item = new Item();
    System.out.println(item.fine(10));
  }
}
abstract class Item {
  abstract int perDay();
  int fine(int late) {
    return late * perDay();
  }
}
class Book extends Item {
  int perDay() { return 2; }
}

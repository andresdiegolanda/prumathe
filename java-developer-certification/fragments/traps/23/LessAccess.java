public class LessAccess {
  public static void main(String[] args) {
    Item item = new Book();
  }
}
class Item {
  public int days() { return 21; }
}
class Book extends Item {
  int days() { return 7; }
}

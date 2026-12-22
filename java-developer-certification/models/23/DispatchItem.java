public class DispatchItem {
  public static void main(String[] args) {
    Item item = new Item();
    System.out.println(item.days());
  }
}

class Item {
  int days() { return 21; }
}

class Book extends Item {
  int days() { return 7; }
  int pages() { return 310; }
}

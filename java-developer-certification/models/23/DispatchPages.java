public class DispatchPages {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.pages());
  }
}

class Item {
  int days() { return 21; }
}

class Book extends Item {
  int days() { return 7; }
  int pages() { return 310; }
}

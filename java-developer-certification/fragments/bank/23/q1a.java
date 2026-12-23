public class Main {
  public static void main(String[] args) {
    Item item = new Book();
    Book book = (Item) item;
    System.out.println("ok");
  }
}
class Item {
  int days() { return 21; }
}
class Book extends Item {
  int pages() { return 310; }
}

public class Layered {
  public static void main(String[] args) {
    Item item = new Book(21);
  }
}
class Item {
  int days = 7;
  Item() {
    show();
  }
  void show() { }
}
class Book extends Item {
  int pages = 310;
  Book(int d) {
    days = d;
  }
  void show() {
    System.out.println(pages);
  }
}

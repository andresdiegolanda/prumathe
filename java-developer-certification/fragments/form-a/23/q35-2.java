public class Main {
  public static void main(String[] args) {
    Desk desk = new Fast();
    Item item = new Book();
    System.out.print(desk.take(item)
        + desk.take(new Book()));
  }
}
class Item { }
class Book extends Item { }
class Desk {
  String take(Item i) { return "a"; }
  String take(Book b) { return "b"; }
}
class Fast extends Desk {
  String take(Item i) { return "c"; }
}

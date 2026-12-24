public class Main {
  public static void main(String[] args) {
    var book = new Book();
    book = new Comic();
    var item = (Item) book;
    item = new Disc();
    book = item;
    System.out.println(item.pages);
  }
}
class Item { }
class Disc extends Item { }
class Book extends Item {
  int pages = 310;
}
class Comic extends Book { }

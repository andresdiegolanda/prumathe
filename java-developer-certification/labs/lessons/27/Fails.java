public class Fails {
  public static void main(String[] args) {
    Item item = new Comic();
    Book book = (Book) item;
    System.out.println(book == item);
    System.out.println(((Comic) item).pages);
    Object any = item;
    Map map = (Map) any;
    System.out.println(map);
  }
}

class Item {}

class Book extends Item {
  int pages = 48;
}

class Comic extends Book {}

class Map extends Item {}

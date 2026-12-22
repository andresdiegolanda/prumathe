public class LabelFails {
  public static void main(String[] args) {
    Item item = new Book();
    Map map = (Map) item;
    System.out.println(map);
  }
}

class Item { }
class Book extends Item {
  int pages = 310;
}
class Map extends Item { }

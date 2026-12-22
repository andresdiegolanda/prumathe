public class Turned {
  public static void main(String[] args) {
    Item item = new Book();
    Disc disc = (Disc) item;
    System.out.println(disc);
  }
}

class Item { }
class Book extends Item {
  int pages = 310;
}
class Disc extends Item { }

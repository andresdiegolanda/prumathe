public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Item { }
class Book extends Item { }
class Shelf {
  protected Item take() { return null; }
}
class Locked extends Shelf {
  public Item take() { return null; }
}

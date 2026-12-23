public class TwoDays {
  public static void main(String[] args) {
    Item item = new Book();
    System.out.println(item.days);
  }
}
class Item { int days = 21; }
class Book extends Item { int days = 7; }

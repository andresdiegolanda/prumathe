public class Main {
  public static void main(String[] args) {
    Item item = new Item();
    Atlas atlas = new Atlas();
    Lent loan = new Book();
    boolean yes = loan instanceof Item;
    System.out.println(yes);
  }
}
interface Lent { }
class Item { }
class Book implements Lent { }
final class Atlas { }

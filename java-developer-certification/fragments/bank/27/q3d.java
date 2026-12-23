public class Main {
  public static void main(String[] args) {
    Item item = new Item();
    Atlas atlas = new Atlas();
    Lent loan = new Book();
    boolean yes = item instanceof Atlas;
    System.out.println(yes);
  }
}
interface Lent { }
class Item { }
class Book implements Lent { }
final class Atlas { }

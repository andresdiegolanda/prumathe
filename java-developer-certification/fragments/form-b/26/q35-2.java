public class Main {
  public static void main(String[] args) {
    Item a = new Disc() { };
    Item b = new Vinyl();
    Item c = new Book() { };
    Item d = new Item() { };
    System.out.println("ok");
  }
}
sealed interface Item { }
abstract non-sealed class Disc
    implements Item { }
class Vinyl extends Disc { }
non-sealed class Book implements Item { }

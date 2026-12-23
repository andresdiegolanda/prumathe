public class NoWord {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
sealed class Item permits Book { }
class Book extends Item { }

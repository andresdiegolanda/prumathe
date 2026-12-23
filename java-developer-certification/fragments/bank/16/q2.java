public class Main {
  public static void main(String[] args) {
    Item a = new Book();
    Book b = null;
    System.out.print(a.rule());
    System.out.print(b.rule());
    System.out.print(((Item) b).rule());
  }
}
class Item {
  static String rule() { return "Item "; }
}
class Book extends Item {
  static String rule() { return "Book "; }
}

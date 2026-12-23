public class Main {
  public static void main(String[] args) {
    System.out.println("ok");
  }
}
class Item {
  Item(String t) { }
  Item(int n) { this("n" + n); }
}
class Book extends Item {
  Book() { super(3); }
  Book(int n) { }
}
class Disc extends Item { }
class Comic extends Book { }

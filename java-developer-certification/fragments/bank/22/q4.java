public class Main {
  public static void main(String[] args) {
    new Book();
    System.out.println();
  }
}
class Item {
  Item() { System.out.print("a "); }
}
class Book extends Item {
  { System.out.print("b "); }
  Book() {
    this(1);
    System.out.print("c ");
  }
  Book(int n) { System.out.print("d "); }
}

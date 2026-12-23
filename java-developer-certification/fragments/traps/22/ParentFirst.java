public class ParentFirst {
  public static void main(String[] args) {
    new Book();
    System.out.println();
  }
}
class Item {
  static { System.out.print("A"); }
  Item() { System.out.print("a"); }
}
class Book extends Item {
  Book() { System.out.print("b"); }
  static { System.out.print("B"); }
}

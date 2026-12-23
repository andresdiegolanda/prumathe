public class Main {
  public static void main(String[] args) {
    System.out.println(Book.count);
  }
}
class Item {
  static int count = 5;
  static { System.out.print("I "); }
}
class Book extends Item {
  static { System.out.print("B "); }
}

public class Main {
  public static void main(String[] args) {
    new Book();
    System.out.println();
  }
}

class Item {
  static { System.out.print("a"); }
  { System.out.print("b"); }
  Item() { System.out.print("c"); }
}

class Book extends Item {
  static { System.out.print("d"); }
  { System.out.print("e"); }
  Book() { System.out.print("f"); }
}

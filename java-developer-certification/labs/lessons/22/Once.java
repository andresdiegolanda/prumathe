public class Once {
  public static void main(String[] args) {
    new Book();
    new Book();
    System.out.println();
  }
}

class Item {
  static { System.out.print("1 "); }
  { System.out.print("a "); }

  Item() {
    System.out.print("b ");
  }
}

class Book extends Item {
  static { System.out.print("2 "); }

  Book() {
    System.out.print("d ");
  }

  { System.out.print("c "); }
}

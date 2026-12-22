public class Main {
  public static void main(String[] args) {
    Book book = null;
    System.out.print("a");
    book.rule();
    new Book();
    System.out.println();
  }
}

class Book {
  static { System.out.print("b"); }
  { System.out.print("c"); }

  static void rule() {
    System.out.print("d");
  }
}

public class Main {
  public static void main(String[] args) {
    System.out.print("a");
    Kind k = Kind.BOOK;
    System.out.println();
  }
}

enum Kind {
  BOOK,
  MAP;

  static { System.out.print("s"); }

  Kind() {
    System.out.print("c");
  }
}

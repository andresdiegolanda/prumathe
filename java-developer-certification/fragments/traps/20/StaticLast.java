public class StaticLast {
  public static void main(String[] args) {
    Kind k = Kind.BOOK;
    System.out.println();
  }
}
enum Kind {
  BOOK;
  static { System.out.print("s"); }
  Kind() { System.out.print("c"); }
}

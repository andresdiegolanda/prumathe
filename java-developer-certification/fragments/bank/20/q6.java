public class Main {
  public static void main(String[] args) {
    System.out.print("m ");
    Kind k = Kind.MAP;
    System.out.println();
  }
}
enum Kind {
  BOOK, MAP;
  static { System.out.print("s "); }
  { System.out.print("i "); }
  Kind() { System.out.print("c "); }
}

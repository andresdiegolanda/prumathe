public class Order {
  public static void main(String[] args) {
    System.out.println("main");
    Kind k = Kind.MAP;
    System.out.println("again");
    k = Kind.BOOK;
  }
}

enum Kind {
  BOOK,
  MAP;

  static {
    System.out.println("static block");
  }

  Kind() {
    System.out.println("constructor of " + name());
  }
}

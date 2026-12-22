public class Main {
  public static void main(String[] args) {
    Kind k = Kind.BOOK;
    System.out.println(k.days);
  }
}

enum Kind {
  BOOK(21),
  MAP(7);

  final int days;

  public Kind(int d) {
    days = d;
  }
}

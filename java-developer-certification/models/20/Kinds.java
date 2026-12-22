public class Kinds {
  public static void main(String[] args) {
    Kind k = Kind.MAP;
    System.out.println(k.days);
  }
}

enum Kind {
  BOOK(21),
  MAP(7);
  final int days;
  Kind(int d) {
    days = d;
  }
}

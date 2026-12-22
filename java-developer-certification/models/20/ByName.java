public class ByName {
  public static void main(String[] args) {
    Kind a = Kind.MAP;
    Kind b = Kind.valueOf("MAP");
    System.out.println(a == b);
    System.out.println(b.ordinal());
  }
}

enum Kind {
  BOOK,
  MAP
}

public class ByNameNo {
  public static void main(String[] args) {
    Kind a = Kind.MAP;
    Kind b = Kind.valueOf("Map");
    System.out.println(a == b);
    System.out.println(b.ordinal());
  }
}

enum Kind {
  BOOK,
  MAP
}

public class BodiesBook {
  public static void main(String[] args) {
    Kind k = Kind.BOOK;
    System.out.println(k.days());
  }
}
enum Kind {
  BOOK,
  MAP {
    int days() { return 7; }
  };
  int days() {
    return 21;
  }
}

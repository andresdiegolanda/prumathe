public class Main {
  public static void main(String[] args) {
    Kind k = Kind.BOOK;
    k = Kind.valueOf("map");
    System.out.println(k.ordinal());
  }
}
enum Kind { BOOK, MAP }

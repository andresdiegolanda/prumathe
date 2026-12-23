public class Main {
  public static void main(String[] args) {
    Kind k = Kind.BOOK;
    k = Kind.valueOf("MA" + "P");
    System.out.println(k.ordinal());
  }
}
enum Kind { BOOK, MAP }

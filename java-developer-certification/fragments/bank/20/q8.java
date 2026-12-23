public class Main {
  public static void main(String[] args) {
    Kind k = Kind.BOOK;
    // here
    System.out.println(k.ordinal());
  }
}
enum Kind { BOOK, MAP }

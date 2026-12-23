public class Main {
  public static void main(String[] args) {
    Kind k = null;
    k = Kind.values()[1];
    System.out.println(k);
  }
}
enum Kind { BOOK, MAP }

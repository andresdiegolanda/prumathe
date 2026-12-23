public class Main {
  public static void main(String[] args) {
    Kind k = null;
    k = Kind.valueOf("MAP");
    System.out.println(k);
  }
}
enum Kind { BOOK, MAP }

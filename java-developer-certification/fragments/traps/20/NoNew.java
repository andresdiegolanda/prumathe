public class NoNew {
  public static void main(String[] args) {
    Kind k = new Kind();
    System.out.println(k);
  }
}
enum Kind { BOOK, MAP }

public class ExactName {
  public static void main(String[] args) {
    Kind k = Kind.valueOf("Map");
    System.out.println(k);
  }
}
enum Kind { BOOK, MAP }

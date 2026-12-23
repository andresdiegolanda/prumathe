public class Main {
  public static void main(String[] args) {
    Kind a = Kind.valueOf("MAP");
    System.out.println(a.ordinal());
    Kind b = Kind.valueOf("map");
    System.out.println(b.ordinal());
  }
}
enum Kind { BOOK, MAP }

public class Ambiguous {
  public static void main(String[] args) {
    lend(1, 2);
  }

  static void lend(int a, long b) {
    System.out.println("int, long");
  }

  static void lend(long a, int b) {
    System.out.println("long, int");
  }
}

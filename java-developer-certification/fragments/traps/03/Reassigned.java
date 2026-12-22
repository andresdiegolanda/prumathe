public class Reassigned {
  public static void main(String[] args) {
    int stock = 4;
    empty(stock);
    System.out.println(stock);
  }

  static void empty(int n) {
    n = 0;
  }
}

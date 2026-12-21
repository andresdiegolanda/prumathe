public class Value {
  public static void main(String[] args) {
    int stock = 4;
    lend(stock);
    System.out.println(stock);
  }

  static void lend(int stock) {
    stock = stock - 1;
    System.out.println(stock);
  }
}

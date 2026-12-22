public class Main {
  static int stock = 5;

  public static void main(String[] args) {
    int now = take(stock);
    System.out.println(stock + " " + now);
  }

  static int take(int stock) {
    stock = stock - 2;
    return stock;
  }
}

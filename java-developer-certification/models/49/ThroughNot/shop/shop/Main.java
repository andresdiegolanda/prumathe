package shop;

public class Main {
  public static void main(String[] args) {
    var total = orders.api.Order.total();
    System.out.println(total.cents());
  }
}

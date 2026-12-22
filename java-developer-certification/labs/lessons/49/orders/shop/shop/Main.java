package shop;

import money.api.Money;
import orders.api.Order;

public class Main {
  public static void main(String[] args) {
    Money total = Order.total();
    System.out.println(total.cents());
  }
}

package shop;

import tax.api.Tax;

public class Main {
  public static void main(String[] args) {
    System.out.println(Tax.on(100));
    System.out.println(Main.class.getModule());
    System.out.println(Tax.class.getModule());
  }
}

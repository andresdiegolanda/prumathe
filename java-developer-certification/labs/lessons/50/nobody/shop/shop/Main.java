package shop;

import java.util.ServiceLoader;
import tax.Tax;

public class Main {
  public static void main(String[] args) {
    var found = ServiceLoader.load(Tax.class).findFirst();
    System.out.println(found);
  }
}

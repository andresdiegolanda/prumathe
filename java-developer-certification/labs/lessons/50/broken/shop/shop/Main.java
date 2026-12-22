package shop;

import java.util.ServiceLoader;
import tax.Tax;

public class Main {
  public static void main(String[] args) {
    for (Tax t : ServiceLoader.load(Tax.class)) {
      System.out.println(t.name() + " from " + t.getClass().getModule());
    }
  }
}

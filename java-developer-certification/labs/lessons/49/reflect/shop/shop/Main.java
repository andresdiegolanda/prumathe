package shop;

import java.lang.reflect.InaccessibleObjectException;

public class Main {
  static void read(String type) throws Exception {
    var field = Class.forName(type).getDeclaredField("percent");
    try {
      field.setAccessible(true);
      System.out.println(field.get(null));
    } catch (InaccessibleObjectException closed) {
      System.out.println(closed.getMessage());
    }
  }

  public static void main(String[] args) throws Exception {
    read("tax.open.Rates");
    read("tax.shown.Rates");
  }
}

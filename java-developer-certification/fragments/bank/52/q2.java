import java.util.*;
public class Main {
  public static void main(String[] args) {
    Locale.setDefault(
        /* here */ null);
    var b = ResourceBundle.getBundle(
        "Menu", Locale.GERMANY);
    System.out.println(b.getString("a"));
  }
}

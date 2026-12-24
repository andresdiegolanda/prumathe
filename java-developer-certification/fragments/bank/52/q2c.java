import java.util.*;
public class Main {
  public static void main(String[] args) {
    Locale.setDefault(
        Locale.of("es", "UY"));
    var b = ResourceBundle.getBundle(
        "Menu", Locale.GERMANY);
    System.out.println(b.getString("a"));
  }
}

import java.util.*;
public class Main {
  public static void main(String[] args) {
    Locale.setDefault(
        Locale.of("pt", "BR"));
    var b = ResourceBundle.getBundle(
        "Menu", Locale.GERMANY);
    System.out.println(b.getString("a"));
  }
}

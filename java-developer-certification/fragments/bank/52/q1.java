import java.util.*;
public class Main {
  public static void main(String[] args) {
    Locale.setDefault(Locale.FRENCH);
    var b = ResourceBundle.getBundle(
        "Menu", Locale.ITALIAN);
    System.out.println(b.getString("a"));
  }
}

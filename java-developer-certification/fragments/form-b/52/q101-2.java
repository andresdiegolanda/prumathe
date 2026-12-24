import java.util.*;
public class Main {
  public static void main(String[] args) {
    Locale.setDefault(
        Locale.of("es", "UY"));
    var t = ResourceBundle.getBundle(
        "Tag", Locale.ITALY);
    System.out.println(t.getLocale()
        + " " + t.containsKey("b")
        + " " + t.containsKey("c"));
  }
}

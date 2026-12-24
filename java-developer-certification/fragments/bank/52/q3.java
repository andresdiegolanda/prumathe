import java.util.*;
public class Main {
  public static void main(String[] args) {
    Locale.setDefault(Locale.ENGLISH);
    var b = ResourceBundle.getBundle(
        "Sign", Locale.of("es", "UY"));
    System.out.println(b.getString("a")
        + b.getString("b")
        + b.getString("c"));
  }
}

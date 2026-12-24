import java.util.*;
public class FromTheParent {
  public static void main(String[] args) {
    Locale.setDefault(Locale.ENGLISH);
    var b = ResourceBundle.getBundle(
        "Sign", Locale.of("es"));
    System.out.println(b.getString("b"));
  }
}

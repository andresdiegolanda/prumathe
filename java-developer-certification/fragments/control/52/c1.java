import java.util.Locale;
import java.util.ResourceBundle;

public class Main {
  public static void main(String[] args) {
    Locale.setDefault(Locale.ENGLISH);
    Locale asked = Locale.JAPAN;
    var t = ResourceBundle.getBundle(
        "Text", asked);
    String a = t.getString("a");
    String b = t.getString("b");
    System.out.println(a + b);
  }
}

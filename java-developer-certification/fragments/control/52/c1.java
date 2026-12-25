import java.util.Locale;
import java.util.ResourceBundle;

public class Main {
  public static void main(String[] args) {
    Locale.setDefault(Locale.ENGLISH);
    Locale asked = Locale.JAPAN;
    var t = ResourceBundle.getBundle(
        "Text", asked);
    System.out.print(t.getString("a"));
    System.out.println(t.getString("b"));
  }
}

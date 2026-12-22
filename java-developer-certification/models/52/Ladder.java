import java.util.Locale;
import java.util.ResourceBundle;

public class Ladder {
  public static void main(String[] args) {
    Locale.setDefault(Locale.US);
    Locale asked = Locale.of("es", "AR");
    var b = ResourceBundle.getBundle(
        "Msg", asked);
    System.out.println(b.getString("hi"));
    System.out.println(b.getString("ok"));
  }
}

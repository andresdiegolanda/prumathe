import java.util.Locale;
import java.util.MissingResourceException;
import java.util.ResourceBundle;

public class Bundles {
  public static void main(String[] args) {
    Locale.setDefault(Locale.US);
    ResourceBundle es = ResourceBundle.getBundle("App", Locale.of("es", "AR"));
    System.out.println(es.getLocale() + " " + es.getString("title") + " " + es.getString("total"));

    ResourceBundle fr = ResourceBundle.getBundle("App", Locale.FRANCE);
    System.out.println(fr.getLocale() + " " + fr.getString("title"));

    ResourceBundle root = ResourceBundle.getBundle("App", Locale.ROOT);
    System.out.println("[" + root.getLocale() + "] " + root.getString("title"));

    try {
      es.getString("discount");
    } catch (MissingResourceException missing) {
      System.out.println(missing.getKey() + " is nowhere");
    }
  }
}

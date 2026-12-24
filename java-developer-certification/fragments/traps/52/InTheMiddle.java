import java.util.*;
public class InTheMiddle {
  public static void main(String[] args) {
    Locale.setDefault(Locale.FRENCH);
    var b = ResourceBundle.getBundle(
        "Menu", Locale.JAPAN);
    System.out.println(b.getLocale());
  }
}

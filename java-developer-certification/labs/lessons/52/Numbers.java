import java.text.NumberFormat;
import java.util.List;
import java.util.Locale;

public class Numbers {
  public static void main(String[] args) {
    for (Locale here : List.of(Locale.US, Locale.GERMANY)) {
      System.out.println(NumberFormat.getInstance(here).format(1234567.891));
      System.out.println(NumberFormat.getCurrencyInstance(here).format(9.5));
      System.out.println(NumberFormat.getPercentInstance(here).format(0.256));
    }
    System.out.println(NumberFormat.getCompactNumberInstance(Locale.US, NumberFormat.Style.SHORT).format(12_345));
    System.out.println(NumberFormat.getCompactNumberInstance(Locale.US, NumberFormat.Style.LONG).format(12_345));
  }
}

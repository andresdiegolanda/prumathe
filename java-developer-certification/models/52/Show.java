import java.text.NumberFormat;
import java.util.Locale;

public class Show {
  public static void main(String[] args) {
    Locale here = Locale.US;
    var number = NumberFormat
        .getInstance(here);
    var money = NumberFormat
        .getCurrencyInstance(here);
    var rate = NumberFormat
        .getPercentInstance(here);
    String a = number.format(1234.5);
    String b = money.format(1234.5);
    String c = rate.format(0.256);
  }
}

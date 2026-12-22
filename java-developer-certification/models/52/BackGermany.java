import java.text.NumberFormat;
import java.text.ParseException;
import java.util.Locale;

public class BackGermany {
  public static void main(String[] args)
      throws ParseException {
    var f = NumberFormat
        .getInstance(Locale.GERMANY);
    Number a = f.parse("1,250.5");
    Number b = f.parse("12 boxes");
    System.out.println(a + " " + b);
  }
}

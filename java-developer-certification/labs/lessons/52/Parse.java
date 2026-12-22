import java.text.NumberFormat;
import java.text.ParseException;
import java.util.Locale;

public class Parse {
  public static void main(String[] args) throws ParseException {
    System.out.println(NumberFormat.getInstance(Locale.US).parse("1.5"));
    System.out.println(NumberFormat.getInstance(Locale.GERMANY).parse("1.5"));
    System.out.println(NumberFormat.getPercentInstance(Locale.US).parse("25%"));
    System.out.println(NumberFormat.getInstance(Locale.US).parse("12 boxes"));
    System.out.println(NumberFormat.getCurrencyInstance(Locale.US).parse("12"));
  }
}

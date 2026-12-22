import java.text.NumberFormat;
import java.text.ParseException;
import java.util.Locale;

public class BackLetters {
  public static void main(String[] args)
      throws ParseException {
    var f = NumberFormat
        .getInstance(Locale.US);
    Number a = f.parse("1,250.5");
    Number b = f.parse("boxes 12");
    System.out.println(a + " " + b);
  }
}

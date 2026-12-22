import java.text.NumberFormat;
import java.util.Locale;

public class Main {
  public static void main(String[] args) {
    var f = NumberFormat
        .getPercentInstance(Locale.US);
    System.out.println(f.format(1.5));
  }
}

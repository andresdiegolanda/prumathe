import java.text.NumberFormat;
import java.util.Locale;

public class Main {
  public static void main(String[] args)
      throws Exception {
    var f = NumberFormat
        .getInstance(Locale.US);
    System.out.println(f.parse("3x4") + " "
        + f.parse("5,0"));
  }
}

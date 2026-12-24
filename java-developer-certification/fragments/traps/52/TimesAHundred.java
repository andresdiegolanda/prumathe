import java.util.*;
import java.text.*;
public class TimesAHundred {
  public static void main(String[] args) {
    var f = NumberFormat
        .getPercentInstance(Locale.ROOT);
    System.out.println(f.format(5));
    System.out.println(f.format(0.25));
  }
}

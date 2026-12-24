import java.util.*;
import java.text.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var f = NumberFormat
        .getPercentInstance(Locale.ROOT);
    System.out.println(f.format(2)
        + " " + f.parse("50%"));
  }
}

import java.util.*;
import java.text.*;
public class Main {
  public static void main(String[] args)
      throws Exception {
    var f = NumberFormat
        .getInstance(Locale.ROOT);
    System.out.println(f.parse("12kg")
        + " " + f.parse("3-4"));
  }
}

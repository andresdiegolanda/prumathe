import java.util.*;
import java.text.*;
public class UpToHere {
  public static void main(String[] args)
      throws Exception {
    var f = NumberFormat
        .getInstance(Locale.ROOT);
    System.out.println(f.parse("7 pens"));
    System.out.println(f.parse("pen 7"));
  }
}

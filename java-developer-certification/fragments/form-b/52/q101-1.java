import java.text.*;
import java.util.*;
public class Main {
  public static void main(String[] args) {
    var us = Locale.US;
    var c = NumberFormat
        .getCurrencyInstance(us);
    var p = NumberFormat
        .getPercentInstance(us);
    System.out.println(c.format(0.125)
        + " " + p.format(0.375));
  }
}

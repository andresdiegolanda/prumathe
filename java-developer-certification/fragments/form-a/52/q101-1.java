import java.text.*;
import java.util.*;
public class Main {
  public static void main(String[] args) {
    var f = new MessageFormat(
        "{1} owes '{0}' {0}", Locale.US);
    Object[] who = {1250, "Ana"};
    System.out.println(f.format(who));
  }
}

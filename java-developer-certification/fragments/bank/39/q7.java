import java.util.*;
public class Main {
  public static void main(String[] args) {
    var o = Optional.of("a");
    o.orElse(say("b"));
    o.orElseGet(() -> say("c"));
    System.out.println();
  }
  static String say(String s) {
    System.out.print(s);
    return s;
  }
}

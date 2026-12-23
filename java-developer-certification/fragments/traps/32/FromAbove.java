import java.util.logging.*;
public class FromAbove {
  public static void main(String[] args) {
    var a = Logger.getLogger("shop");
    var b = Logger.getLogger("shop.web");
    a.setLevel(Level.SEVERE);
    System.out.println(b.getLevel());
    System.out.println(
        b.isLoggable(Level.WARNING));
  }
}

import java.util.logging.*;
public class Main {
  public static void main(String[] args) {
    var a = Logger.getLogger("shop");
    var b = Logger.getLogger("shop.web");
    var c =
        Logger.getLogger("shop.web.cart");
    a.setLevel(Level.FINE);
    b.setLevel(Level.SEVERE);
    System.out.print(
        c.isLoggable(Level.INFO) + " ");
    b.setLevel(null);
    System.out.println(
        c.isLoggable(Level.INFO));
  }
}

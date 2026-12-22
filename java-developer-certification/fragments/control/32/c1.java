import java.util.logging.*;

public class Main {
  public static void main(String[] args) {
    var a = Logger.getLogger("shop");
    var b = Logger.getLogger("shop.web");
    a.setLevel(Level.SEVERE);
    System.out.println(b.getLevel() + " "
        + b.isLoggable(Level.WARNING));
  }
}

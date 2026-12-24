import java.util.logging.*;
public class Main {
  public static void main(String[] args) {
    var a = Logger.getLogger("shop");
    var b = Logger.getLogger("shop");
    var c = Logger.getLogger("shopping");
    a.setLevel(Level.FINE);
    b.setLevel(Level.SEVERE);
    boolean x = a.isLoggable(Level.INFO);
    boolean y = c.isLoggable(Level.INFO);
    System.out.println(x + " " + y);
  }
}

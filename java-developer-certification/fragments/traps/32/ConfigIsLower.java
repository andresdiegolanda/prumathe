import java.util.logging.*;
public class ConfigIsLower {
  public static void main(String[] args) {
    var log = Logger.getLogger("shop");
    log.setLevel(Level.CONFIG);
    System.out.println(
        log.isLoggable(Level.INFO));
    System.out.println(
        log.isLoggable(Level.FINE));
  }
}

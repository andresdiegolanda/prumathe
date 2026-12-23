import java.util.logging.*;
public class Main {
  public static void main(String[] args) {
    var log = Logger.getLogger("shop");
    log.setLevel(Level.CONFIG);
    boolean yes =
        log.isLoggable(/* here */);
    System.out.println(yes);
  }
}

import java.util.logging.Level;
import java.util.logging.Logger;

public class Default {
  public static void main(String[] args) {
    Logger log = Logger.getLogger("library");
    log.severe("fire");
    log.info("lent");
    log.fine("21 days");
    System.out.println("own level: " + log.getLevel());
    System.out.println("INFO " + log.isLoggable(Level.INFO) + ", FINE " + log.isLoggable(Level.FINE));
  }
}

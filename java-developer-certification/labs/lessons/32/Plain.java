import java.util.logging.ConsoleHandler;
import java.util.logging.Handler;
import java.util.logging.Level;
import java.util.logging.Logger;

public class Plain {
  public static void main(String[] args) {
    System.setErr(System.out);
    System.setProperty("java.util.logging.SimpleFormatter.format", "%4$s: %5$s%n");
    Logger log = Logger.getLogger("library");
    log.setUseParentHandlers(false);
    Handler console = new ConsoleHandler();
    log.addHandler(console);
    log.setLevel(Level.ALL);
    log.config("before");
    console.setLevel(Level.CONFIG);
    log.config("after");
    log.fine("never");
  }
}

import java.util.logging.*;
public class Main {
  public static void main(String[] args) {
    var log = Logger.getLogger("shop");
    log.setUseParentHandlers(false);
    log.addHandler(new Out());
    log.setLevel(Level.CONFIG);
    log.fine("a");
    log.config("b");
    log.warning("c");
  }
}
class Out extends ConsoleHandler {
  public void publish(LogRecord r) {
    if (isLoggable(r))
      System.out.println(r.getMessage());
  }
}

import java.util.logging.*;
public class NotLoudEnough {
  public static void main(String[] args) {
    var log = Logger.getLogger("shop");
    log.setUseParentHandlers(false);
    log.addHandler(new Out());
    log.setLevel(Level.WARNING);
    log.info("open");
    log.severe("on fire");
  }
}
class Out extends ConsoleHandler {
  public void publish(LogRecord r) {
    System.out.println(r.getMessage());
  }
}

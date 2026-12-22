import java.util.logging.*;
public class Threshold {
  public static void main(String[] args) {
    Logger log = Logger.getLogger("lib");
    log.setUseParentHandlers(false);
    log.addHandler(new Screen());
    log.setLevel(Level.WARNING);
    log.info("lent");
    log.warning("late");
  }
}
class Screen extends ConsoleHandler {
  public void publish(LogRecord r) {
    if (isLoggable(r))
      System.out.println(r.getMessage());
  }
}

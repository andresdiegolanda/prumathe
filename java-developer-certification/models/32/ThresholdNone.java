import java.util.logging.*;
public class ThresholdNone {
  public static void main(String[] args) {
    Logger log = Logger.getLogger("lib");
    log.setUseParentHandlers(false);
    log.addHandler(new Screen());
    log.info("lent");
    log.fine("21 days");
  }
}
class Screen extends ConsoleHandler {
  public void publish(LogRecord r) {
    if (isLoggable(r))
      System.out.println(r.getMessage());
  }
}

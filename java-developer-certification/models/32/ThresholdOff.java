import java.util.logging.*;
public class ThresholdOff {
  public static void main(String[] args) {
    Logger log = Logger.getLogger("lib");
    log.setUseParentHandlers(false);
    log.addHandler(new Screen());
    log.setLevel(Level.OFF);
    log.info("lent");
    log.severe("fire");
  }
}
class Screen extends ConsoleHandler {
  public void publish(LogRecord r) {
    if (isLoggable(r))
      System.out.println(r.getMessage());
  }
}

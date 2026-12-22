import java.util.logging.*;
public class SecondFine {
  public static void main(String[] args) {
    Logger log = Logger.getLogger("lib");
    Handler screen = new Screen();
    log.addHandler(screen);
    log.setLevel(Level.FINE);
    screen.setLevel(Level.FINE);
    log.fine("21 days");
  }
}
class Screen extends ConsoleHandler {
  public void publish(LogRecord r) {
    if (isLoggable(r))
      System.out.println(r.getMessage());
  }
}

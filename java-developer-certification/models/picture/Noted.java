import java.util.logging.*;
public class Noted {
  public static void main(String[] args) {
    Logger log = Logger.getLogger("library");
    Screen out = new Screen();
    log.setUseParentHandlers(false);
    log.addHandler(out);
    log.setLevel(Level.INFO);
    try { throw new RuntimeException("late"); }
    catch (RuntimeException e) {
      log.fine("a loan");
      log.warning(e.getMessage());
    }
  }
}
class Screen extends ConsoleHandler {
  public void publish(LogRecord r) {
    super.publish(r);
  }
}

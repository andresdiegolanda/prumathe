import java.util.logging.*;
public class ChildTwice {
  public static void main(String[] args) {
    var lib = Logger.getLogger("lib");
    var web = Logger.getLogger("lib.web");
    lib.setUseParentHandlers(false);
    lib.addHandler(new Screen());
    lib.setLevel(Level.WARNING);
    web.addHandler(new Screen());
    web.warning("late");
  }
}
class Screen extends ConsoleHandler {
  public void publish(LogRecord r) {
    System.out.println(r.getMessage());
  }
}

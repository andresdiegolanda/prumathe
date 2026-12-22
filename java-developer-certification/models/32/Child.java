import java.util.logging.*;
public class Child {
  public static void main(String[] args) {
    var lib = Logger.getLogger("lib");
    var web = Logger.getLogger("lib.web");
    lib.setUseParentHandlers(false);
    lib.addHandler(new Screen());
    lib.setLevel(Level.WARNING);
    web.info("lent");
    web.warning("late");
  }
}
class Screen extends ConsoleHandler {
  public void publish(LogRecord r) {
    System.out.println(r.getMessage());
  }
}

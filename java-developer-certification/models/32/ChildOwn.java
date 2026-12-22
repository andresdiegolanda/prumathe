import java.util.logging.*;
public class ChildOwn {
  public static void main(String[] args) {
    var lib = Logger.getLogger("lib");
    var web = Logger.getLogger("lib.web");
    lib.setUseParentHandlers(false);
    lib.addHandler(new Screen());
    lib.setLevel(Level.WARNING);
    web.setLevel(Level.INFO);
    web.info("lent");
  }
}
class Screen extends ConsoleHandler {
  public void publish(LogRecord r) {
    System.out.println(r.getMessage());
  }
}

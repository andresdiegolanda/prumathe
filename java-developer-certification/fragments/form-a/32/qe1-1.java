import java.util.logging.*;
public class Main {
  public static void main(String[] args) {
    var a = Logger.getLogger("shop");
    var b = Logger.getLogger("shop.web");
    a.setUseParentHandlers(false);
    a.addHandler(new Out());
    b.addHandler(new Out());
    a.setLevel(Level.SEVERE);
    b.setLevel(Level.INFO);
    b.warning("2"); b.severe("3");
  }
}
class Out extends ConsoleHandler {
  public void publish(LogRecord r)
  { System.out.println(r.getMessage()); }
}

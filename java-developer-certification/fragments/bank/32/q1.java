import java.util.logging.*;
public class Main {
  public static void main(String[] args) {
    var log = Logger.getLogger("shop");
    log.setUseParentHandlers(false);
    log.setLevel(Level.INFO);
    log.fine(text("a"));
    log.fine(() -> text("b"));
    log.info(() -> text("c"));
    System.out.println();
  }
  static String text(String s) {
    System.out.print(s);
    return s;
  }
}

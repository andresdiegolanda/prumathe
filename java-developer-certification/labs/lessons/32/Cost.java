import java.util.logging.Level;
import java.util.logging.Logger;

public class Cost {
  static int built;

  public static void main(String[] args) {
    Logger log = Logger.getLogger("library");
    log.setLevel(Level.WARNING);
    log.info(report());
    System.out.println("built " + built);
    log.info(() -> report());
    System.out.println("built " + built);
  }

  static String report() {
    built++;
    return "report " + built;
  }
}

import java.util.logging.Level;
import java.util.logging.Logger;

public class Ladder {
  public static void main(String[] args) {
    Logger log = Logger.getLogger("library");
    Level[] all = {Level.SEVERE, Level.WARNING, Level.INFO, Level.CONFIG, Level.FINE, Level.FINER, Level.FINEST};
    for (Level level : all) {
      log.setLevel(level);
      int open = 0;
      for (Level message : all) if (log.isLoggable(message)) open++;
      System.out.println(level + " " + level.intValue() + " lets through " + open);
    }
    log.setLevel(Level.OFF);
    System.out.println("OFF " + log.isLoggable(Level.SEVERE));
  }
}

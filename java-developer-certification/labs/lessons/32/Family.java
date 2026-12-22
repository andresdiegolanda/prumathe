import java.util.logging.Handler;
import java.util.logging.Level;
import java.util.logging.LogRecord;
import java.util.logging.Logger;

public class Family {
  public static void main(String[] args) {
    Logger library = Logger.getLogger("library");
    Logger loans = Logger.getLogger("library.loans");
    library.setUseParentHandlers(false);
    library.addHandler(new Screen("library"));
    library.setLevel(Level.WARNING);
    System.out.println(loans.getParent().getName() + " " + loans.getLevel());
    loans.info("one");
    loans.warning("two");
    loans.setLevel(Level.FINE);
    loans.fine("three");
    loans.addHandler(new Screen("loans"));
    loans.info("four");
    loans.setUseParentHandlers(false);
    loans.info("five");
  }
}

class Screen extends Handler {
  final String name;

  Screen(String name) {
    this.name = name;
  }

  public void publish(LogRecord record) {
    System.out.println(name + " > " + record.getLoggerName() + ": " + record.getMessage());
  }

  public void flush() {}

  public void close() {}
}

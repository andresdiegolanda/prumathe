import java.time.*;
import java.time.temporal.ChronoUnit;

public class Main {
  public static void main(String[] args) {
    var t = Instant.parse(
        "2026-01-15T10:00:00Z");
    t = t.plus(1, ChronoUnit.WEEKS);
    System.out.println(t);
  }
}

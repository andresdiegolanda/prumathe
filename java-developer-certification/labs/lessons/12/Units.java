import java.time.*;
import java.time.temporal.ChronoUnit;

public class Units {
  public static void main(String[] args) {
    Instant start = Instant.parse("2026-03-28T11:00:00Z");
    System.out.println(start.plus(1, ChronoUnit.DAYS));
    System.out.println(start.plus(1, ChronoUnit.MONTHS));
  }
}

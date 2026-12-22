import java.time.*;
import java.time.temporal.ChronoUnit;

public class Main {
  public static void main(String[] args) {
    Instant a = Instant.parse(
        "2026-01-31T00:00:00Z");
    var b = a.plus(1, ChronoUnit.DAYS);
    System.out.println(b);
    var c = a.plus(1, ChronoUnit.MONTHS);
    System.out.println(c);
  }
}

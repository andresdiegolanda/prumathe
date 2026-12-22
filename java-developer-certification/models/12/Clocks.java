import java.time.*;

public class Clocks {
  public static void main(String[] args) {
    Instant now = Instant.parse(
        "2026-01-15T17:00:00Z");
    ZonedDateTime rome = now.atZone(
        ZoneId.of("Europe/Rome"));
    System.out.println(now);
    System.out.println(rome);
    Instant same = rome.toInstant();
    System.out.println(same.equals(now));
  }
}

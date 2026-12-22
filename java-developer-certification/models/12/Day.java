import java.time.*;

public class Day {
  public static void main(String[] args) {
    ZonedDateTime a = ZonedDateTime.of(
        2026, 3, 28, 12, 0, 0, 0,
        ZoneId.of("Europe/Rome"));
    ZonedDateTime b = a.plusDays(1);
    ZonedDateTime c = a.plusHours(24);
    System.out.println(b.getHour());
    System.out.println(c.getHour());
  }
}

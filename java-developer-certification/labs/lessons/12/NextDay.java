import java.time.*;

public class NextDay {
  public static void main(String[] args) {
    ZonedDateTime noon = ZonedDateTime.of(2026, 3, 28, 12, 0, 0, 0, ZoneId.of("Europe/Rome"));
    ZonedDateTime day = noon.plusDays(1);
    ZonedDateTime hours = noon.plusHours(24);
    System.out.println(day.toLocalTime() + " " + hours.toLocalTime());
    System.out.println(Duration.between(noon, day));
    System.out.println(noon.plus(Period.ofDays(1)).equals(day));
  }
}

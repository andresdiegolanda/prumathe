import java.time.*;

public class Gap {
  public static void main(String[] args) {
    ZonedDateTime a = ZonedDateTime.of(
        2026, 3, 29, 1, 30, 0, 0,
        ZoneId.of("Europe/Rome"));
    ZonedDateTime b = ZonedDateTime.of(
        2026, 3, 29, 2, 30, 0, 0,
        ZoneId.of("Europe/Rome"));
    System.out.println(a);
    System.out.println(b);
  }
}

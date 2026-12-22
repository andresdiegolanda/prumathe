import java.time.*;

public class Overlap {
  public static void main(String[] args) {
    ZonedDateTime a = ZonedDateTime.of(
        2026, 10, 25, 2, 30, 0, 0,
        ZoneId.of("Europe/Rome"));
    ZonedDateTime b = a.plusHours(1);
    System.out.println(a);
    System.out.println(b);
  }
}

import java.time.*;

public class Main {
  public static void main(String[] args) {
    ZonedDateTime a = ZonedDateTime.of(
        2026, 1, 15, 18, 0, 0, 0,
        ZoneId.of("Europe/Rome"));
    var b = a.withZoneSameInstant(
        ZoneId.of("America/Lima"));
    System.out.println(a.equals(b));
    System.out.println(a.isEqual(b));
  }
}

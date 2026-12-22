import java.time.*;

public class SameInstant {
  public static void main(String[] args) {
    var z = ZoneId.of("Europe/Lisbon");
    var a = ZonedDateTime.of(
        2026, 1, 15, 12, 0, 0, 0, z);
    var b = a.withZoneSameInstant(
        ZoneId.of("Europe/Madrid"));
    System.out.println(a.equals(b));
    System.out.println(a.isEqual(b));
  }
}

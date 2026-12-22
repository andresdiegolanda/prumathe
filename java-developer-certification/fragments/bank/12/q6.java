import java.time.*;

public class Main {
  public static void main(String[] args) {
    var z = ZoneId.of("Europe/Lisbon");
    var a = ZonedDateTime.of(
        2026, 7, 15, 12, 0, 0, 0, z);
    var b = a.withZoneSameInstant(
        ZoneOffset.ofHours(1));
    System.out.print(a.equals(b) + " ");
    System.out.println(a.isEqual(b));
  }
}

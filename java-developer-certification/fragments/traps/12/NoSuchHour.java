import java.time.*;

public class NoSuchHour {
  public static void main(String[] args) {
    var z = ZoneId.of("America/New_York");
    var a = ZonedDateTime.of(
        2026, 3, 8, 2, 30, 0, 0, z);
    System.out.println(a.toLocalTime());
  }
}

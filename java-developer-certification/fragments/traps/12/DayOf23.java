import java.time.*;

public class DayOf23 {
  public static void main(String[] args) {
    var z = ZoneId.of("America/New_York");
    var a = ZonedDateTime.of(
        2026, 3, 7, 12, 0, 0, 0, z);
    var b = a.plusDays(1);
    var d = Duration.between(a, b);
    System.out.println(d);
  }
}

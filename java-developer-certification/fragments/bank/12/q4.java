import java.time.*;

public class Main {
  public static void main(String[] args) {
    var z = ZoneId.of("America/New_York");
    var a = ZonedDateTime.of(
        2026, 3, 7, 2, 30, 0, 0, z);
    var b = a.plusDays(2);
    var c = a.plusDays(1).plusDays(1);
    System.out.println(b.toLocalTime());
    System.out.println(c.toLocalTime());
  }
}

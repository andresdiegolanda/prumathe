import java.time.*;

public class Main {
  public static void main(String[] args) {
    var z = ZoneId.of("America/New_York");
    var a = ZonedDateTime.of(
        2026, 10, 31, 9, 0, 0, 0, z);
    var b = a.plusDays(1);
    var d = Duration.between(a, b);
    System.out.println(d);
  }
}

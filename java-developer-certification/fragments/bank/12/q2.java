import java.time.*;
public class Main {
  public static void main(String[] args) {
    var z = ZoneId.of("America/New_York");
    var a = ZonedDateTime.of(
        2026, 3, 7, 9, 0, 0, 0, z);
    var b = a.plusDays(1);
    var c = a.plusHours(24);
    System.out.println(b.getHour() == 9);
    System.out.println(c.getHour() == 9);
    System.out.println(b.isBefore(c));
    System.out.println(b.equals(c));
  }
}

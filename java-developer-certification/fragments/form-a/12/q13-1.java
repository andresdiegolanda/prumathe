import java.time.*;

public class Main {
  public static void main(String[] args) {
    var z = ZoneId.of("America/New_York");
    var a = LocalDateTime.of(
        2026, 11, 1, 0, 30);
    var b = a.atZone(z).plusHours(2);
    var c = a.plusHours(2).atZone(z);
    System.out.println(b.toLocalTime());
    System.out.println(c.toLocalTime());
  }
}

import java.time.*;

public class Main {
  public static void main(String[] args) {
    var z = ZoneId.of("America/New_York");
    var a = ZonedDateTime.of(
        2026, 3, 8, 2, 15, 0, 0, z);
    System.out.print(a.toLocalTime());
    System.out.println(a.getOffset());
  }
}

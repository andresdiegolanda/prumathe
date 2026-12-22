import java.time.*;

public class Twice {
  public static void main(String[] args) {
    ZoneId zone = ZoneId.of("Europe/Rome");
    ZonedDateTime first = ZonedDateTime.of(2026, 10, 25, 2, 30, 0, 0, zone);
    ZonedDateTime second = first.plusHours(1);
    System.out.println(first.toLocalTime() + " " + second.toLocalTime());
    System.out.println(first.getOffset() + " " + second.getOffset());
    System.out.println(ZonedDateTime.of(2026, 3, 29, 2, 30, 0, 0, zone).toLocalTime());
  }
}

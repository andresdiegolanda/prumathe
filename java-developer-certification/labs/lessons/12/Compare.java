import java.time.*;

public class Compare {
  public static void main(String[] args) {
    ZonedDateTime rome = ZonedDateTime.of(2026, 1, 15, 18, 0, 0, 0, ZoneId.of("Europe/Rome"));
    ZonedDateTime utc = rome.withZoneSameInstant(ZoneId.of("UTC"));
    System.out.println(rome.equals(utc));
    System.out.println(rome.isEqual(utc));
    System.out.println(rome.toInstant().equals(utc.toInstant()));
  }
}

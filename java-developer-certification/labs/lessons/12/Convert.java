import java.time.*;

public class Convert {
  public static void main(String[] args) {
    ZonedDateTime rome = ZonedDateTime.of(2026, 1, 15, 18, 0, 0, 0, ZoneId.of("Europe/Rome"));
    ZoneId lima = ZoneId.of("America/Lima");
    System.out.println(rome.withZoneSameInstant(lima));
    System.out.println(rome.withZoneSameLocal(lima));
    System.out.println(rome.toInstant());
  }
}

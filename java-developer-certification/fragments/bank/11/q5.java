import java.time.*;
public class Main {
  public static void main(String[] args) {
    var d = LocalDate.of(2026, 3, 9);
    var t = LocalTime.of(10, 0);
    d = d.plus(Period.ofDays(1));
    t = t.plus(Duration.ofDays(1));
    t = t.plus(Duration.ofHours(30));
    d = d.plus(Duration.ofDays(1));
    System.out.println(d + " " + t);
  }
}

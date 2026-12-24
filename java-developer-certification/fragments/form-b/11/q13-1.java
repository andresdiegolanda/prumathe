import java.time.*;

public class Main {
  public static void main(String[] args) {
    var a = LocalDateTime.of(
        2026, 5, 4, 18, 0);
    var b = a.plusHours(8);
    var c = LocalTime.of(18, 0);
    var d = c.plusHours(8);
    System.out.println(
        Duration.between(a, b));
    System.out.println(
        Duration.between(c, d));
  }
}

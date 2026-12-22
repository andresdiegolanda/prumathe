import java.time.*;

public class Hours {
  public static void main(String[] args) {
    var a = LocalDateTime.of(
        2026, 3, 9, 10, 0);
    var b = a.plus(Period.ofDays(2));
    System.out.println(b);
    var c = a.plus(Duration.ofHours(36));
    System.out.println(c);
  }
}

import java.time.*;

public class Days {
  public static void main(String[] args) {
    var a = LocalDate.of(2026, 3, 9);
    var b = a.plus(Period.ofDays(2));
    System.out.println(b);
    var c = a.plus(Duration.ofDays(2));
    System.out.println(c);
  }
}

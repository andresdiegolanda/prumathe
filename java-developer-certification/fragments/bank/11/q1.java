import java.time.*;

public class Main {
  public static void main(String[] args) {
    var d = LocalDate.of(2026, 5, 30);
    d.plusWeeks(1);
    d = d.plusDays(2);
    d.minusMonths(1);
    System.out.println(d);
  }
}

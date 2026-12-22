import java.time.LocalDate;

public class Main {
  public static void main(String[] args) {
    var d = LocalDate.of(2026, 1, 31);
    d = d.plusMonths(1);
    d.plusDays(1);
    System.out.println(d);
  }
}

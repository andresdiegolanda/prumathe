import java.time.LocalDate;

public class Twice {
  public static void main(String[] args) {
    var end = LocalDate.of(2026, 1, 31);
    var one = end.plusMonths(1);
    var two = one.plusMonths(1);
    System.out.println(one);
    System.out.println(two);
  }
}

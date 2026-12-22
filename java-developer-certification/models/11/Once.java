import java.time.LocalDate;

public class Once {
  public static void main(String[] args) {
    var end = LocalDate.of(2026, 1, 31);
    var one = end.plusMonths(1);
    var two = end.plusMonths(2);
    System.out.println(one);
    System.out.println(two);
  }
}

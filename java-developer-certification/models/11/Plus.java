import java.time.LocalDate;

public class Plus {
  public static void main(String[] args) {
    var lent = LocalDate.of(2026, 3, 9);
    lent.plusDays(14);
    System.out.println(lent);
    var due = lent.plusDays(14);
    System.out.println(due);
  }
}

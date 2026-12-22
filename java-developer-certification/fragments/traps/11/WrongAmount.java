import java.time.*;

public class WrongAmount {
  public static void main(String[] args) {
    var due = LocalDate.of(2026, 6, 1);
    due = due.plus(Duration.ofDays(7));
    System.out.println(due);
  }
}

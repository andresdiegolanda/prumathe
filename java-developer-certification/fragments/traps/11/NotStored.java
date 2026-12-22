import java.time.*;

public class NotStored {
  public static void main(String[] args) {
    var due = LocalDate.of(2026, 6, 1);
    due.plusDays(7);
    System.out.println(due);
  }
}
